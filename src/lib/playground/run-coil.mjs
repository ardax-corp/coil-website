// Runs the coil compiler, built for wasm32-wasip1, against an in-memory file
// system. Shared by the browser worker and the Node scripts that check the
// playground, so both run programs the same way.
//
// The program's files sit at the root of an in-memory file system, which is
// also the working directory, next to the standard library (STDLIB) and /tmp.
// Nothing is persisted.

import { STDLIB } from "./plan.mjs";
import { ConsoleStdout, Directory, Fd, File, OpenFile, PreopenDirectory, WASI, WASIProcExit, strace, wasi as defs } from "@bjorn3/browser_wasi_shim";

const encoder = new TextEncoder();

// Output is captured, not a terminal: no progress bars or colour codes.
class Pipe extends ConsoleStdout {
  fd_fdstat_get() {
    const r = super.fd_fdstat_get();
    r.fdstat.fs_filetype = defs.FILETYPE_UNKNOWN;
    return r;
  }
}

// Compiled code. `coil` compiles a program's functions to WebAssembly and
// writes the module to this file: the number of its entry functions (a
// little-endian u32), then the module. It reads back where the entries went
// in its function table (an i32, -1 when the module did not load), and the
// program runs compiled. Without the file, coil interprets the program.
const LOADER = ".coil-wasm-code";

class CodeLoader extends File {
  constructor() {
    super(new Uint8Array());
    this.instance = null;
  }
  path_open() {
    return { ret: defs.ERRNO_SUCCESS, fd_obj: new OpenLoader(this) };
  }
}

class OpenLoader extends Fd {
  constructor(loader) {
    super();
    this.loader = loader;
    this.written = [];
    this.reply = null;
  }
  fd_fdstat_get() {
    return { ret: 0, fdstat: new defs.Fdstat(defs.FILETYPE_REGULAR_FILE, 0) };
  }
  fd_write(data) {
    this.written.push(data.slice());
    return { ret: 0, nwritten: data.byteLength };
  }
  fd_read(size) {
    this.reply ??= this.load();
    const out = this.reply.slice(0, size);
    this.reply = this.reply.slice(out.length);
    return { ret: 0, data: out };
  }
  /** Instantiates the written module against coil's own instance. */
  load() {
    const reply = new Uint8Array(4);
    const view = new DataView(reply.buffer);
    view.setInt32(0, -1, true);
    try {
      const bytes = new Uint8Array(this.written.reduce((n, c) => n + c.byteLength, 0));
      let at = 0;
      for (const c of this.written) {
        bytes.set(c, at);
        at += c.byteLength;
      }
      const n = new DataView(bytes.buffer).getUint32(0, true);
      const exports = this.loader.instance.exports;
      const table = exports.__indirect_function_table;
      // A worker may compile a module of any size synchronously.
      const module = new WebAssembly.Module(bytes.subarray(4));
      const base = table.grow(n);
      const env = {
        memory: exports.memory,
        __indirect_function_table: table,
        __stack_pointer: exports.__stack_pointer,
        table_base: new WebAssembly.Global({ value: "i32" }, base),
      };
      const direct = {};
      for (const { module: from, name } of WebAssembly.Module.imports(module)) {
        if (from === "env") env[name] ??= exports[name];
        else if (from === "direct") direct[name] = table.get(Number(name));
      }
      new WebAssembly.Instance(module, { env, direct });
      view.setInt32(0, base, true);
    } catch (e) {
      // The interpreter runs the program instead.
      globalThis.COIL_STRACE && console.error("compiled code did not load:", e);
    }
    return reply;
  }
}

/** Builds a Directory from a { "a/b.coil": "source" } map. */
export function tree(files) {
  const root = new Map();
  for (const [path, text] of Object.entries(files)) {
    const parts = path.split("/").filter(Boolean);
    let dir = root;
    for (const part of parts.slice(0, -1)) {
      if (!dir.has(part)) dir.set(part, new Directory(new Map()));
      dir = dir.get(part).contents;
    }
    dir.set(parts.at(-1), new File(typeof text === "string" ? encoder.encode(text) : text));
  }
  return new Directory(root);
}

/**
 * Runs `coil <args>` once.
 *
 *   module   a compiled WebAssembly.Module
 *   stdlib   { "path.coil": source } of the standard library
 *   files    { "main.coil": source } of the program, at the root
 *   args     arguments after `coil`, e.g. ["--root", STDLIB, "-A", "main.coil"]
 *   stdin    text the program reads from standard input
 *   compiled false to interpret the program instead of compiling it
 *   onStdout, onStderr  called with each chunk of output text
 *
 * Returns the exit code. Throws when the module traps (a compiler crash).
 */
export async function runCoil({ module, stdlib, files, args, stdin = "", compiled = true, onStdout, onStderr }) {
  const root = tree(files);
  const lib = tree(Object.fromEntries(Object.entries(stdlib).map(([p, t]) => [`${STDLIB.slice(1)}/${p}`, t])));
  for (const [name, dir] of [...lib.contents, ["tmp", new Directory(new Map())]]) {
    dir.parent = root;
    root.contents.set(name, dir);
  }
  const decoder = (fn) => {
    const d = new TextDecoder();
    return new Pipe((bytes) => fn?.(d.decode(bytes, { stream: true })));
  };
  const loader = new CodeLoader();
  if (compiled) root.contents.set(LOADER, loader);
  const fds = [
    new OpenFile(new File(encoder.encode(stdin))),
    decoder(onStdout),
    decoder(onStderr),
    new PreopenDirectory("/", root.contents),
  ];
  // TMPDIR keeps the compiler's caches inside the sandbox.
  const wasi = new WASI(["coil", ...args], ["TMPDIR=/tmp", "NO_COLOR=1"], fds, { debug: false });
  const instance = await WebAssembly.instantiate(module, { wasi_snapshot_preview1: globalThis.COIL_STRACE ? strace(wasi.wasiImport, []) : wasi.wasiImport });
  loader.instance = instance;
  try {
    return wasi.start(instance);
  } catch (e) {
    if (e instanceof WASIProcExit) return e.code;
    throw e;
  }
}
