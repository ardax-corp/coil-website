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
const decoder = new TextDecoder();

// Output is captured, not a terminal: no progress bars or colour codes.
class Pipe extends ConsoleStdout {
  fd_fdstat_get() {
    const r = super.fd_fdstat_get();
    r.fdstat.fs_filetype = defs.FILETYPE_UNKNOWN;
    return r;
  }
}

// The program. `coil` compiles it to a WebAssembly module of its own, which
// the browser's engine runs far faster than the interpreter in `coil`. It
// writes a run to this file and reads back how the run ended
// (`coil-host/src/engine/page.rs` in coil-lang). Every number is a
// little-endian u32. The run:
//
//   1 when what the program prints comes back in the reply, else 0
//   the number of arguments, and of each its length and its bytes
//   an address and the word to write there before the start (address 0: none)
//   the address and the length of the memory to send back
//   the module
//
// The reply: 0 and the exit status, 1 and 0 when the program trapped, or 2
// and 0 when the module did not load. Then the output, the error output (after
// a trap also what it was) and the memory asked for, each a length and its
// bytes. Without the file, `coil` interprets the program.
const RUN = ".coil-wasm-run";

class RunFile extends File {
  /** `start(module, args, output)` runs a program: see `runCoil`. */
  constructor(start) {
    super(new Uint8Array());
    this.start = start;
  }
  path_open() {
    return { ret: defs.ERRNO_SUCCESS, fd_obj: new OpenRun(this.start) };
  }
}

function concat(chunks) {
  const out = new Uint8Array(chunks.reduce((n, c) => n + c.byteLength, 0));
  let at = 0;
  for (const c of chunks) {
    out.set(c, at);
    at += c.byteLength;
  }
  return out;
}

const word = (n) => new Uint8Array(new Uint32Array([n]).buffer);

class OpenRun extends Fd {
  constructor(start) {
    super();
    this.start = start;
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
    this.reply ??= this.run();
    const out = this.reply.slice(0, size);
    this.reply = this.reply.subarray(out.length);
    return { ret: 0, data: out };
  }
  run() {
    const bytes = concat(this.written);
    this.written = [];
    const view = new DataView(bytes.buffer);
    let at = 0;
    const next = () => view.getUint32((at += 4) - 4, true);
    const captured = next() === 1;
    const args = Array.from({ length: next() }, () => {
      const n = next();
      return decoder.decode(bytes.subarray(at, (at += n)));
    });
    const [poke, value, from, length] = [next(), next(), next(), next()];
    const output = captured ? { stdout: [], stderr: [] } : null;
    let ended = [2, 0];
    let memory = new Uint8Array();
    try {
      // A worker may compile a module of any size synchronously.
      const module = new WebAssembly.Module(bytes.subarray(at));
      const { instance, wasi } = this.start(module, args, output);
      const heap = () => instance.exports.memory.buffer;
      if (poke) new DataView(heap()).setUint32(poke, value, true);
      try {
        ended = [0, wasi.start(instance)];
      } catch (e) {
        if (e instanceof WASIProcExit) ended = [0, e.code];
        else {
          ended = [1, 0];
          output?.stderr.push(encoder.encode(`${e}\n`));
        }
      }
      memory = new Uint8Array(heap(), from, length);
    } catch (e) {
      // The interpreter in `coil` runs it instead.
      globalThis.COIL_STRACE && console.error("the program's module did not load:", e);
    }
    const blocks = [concat(output?.stdout ?? []), concat(output?.stderr ?? []), memory];
    return concat([...ended.map(word), ...blocks.flatMap((b) => [word(b.byteLength), b])]);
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
 *   compiled false to run the program in coil's own interpreter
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
  const text = (fn) => {
    const d = new TextDecoder();
    return new Pipe((bytes) => fn?.(d.decode(bytes, { stream: true })));
  };
  // TMPDIR keeps the compiler's caches inside the sandbox.
  const env = ["TMPDIR=/tmp", "NO_COLOR=1"];
  const start = (args, stdin, stdout, stderr) => {
    const fds = [new OpenFile(new File(encoder.encode(stdin))), stdout, stderr, new PreopenDirectory("/", root.contents)];
    const wasi = new WASI(args, env, fds, { debug: false });
    const imports = globalThis.COIL_STRACE ? strace(wasi.wasiImport, []) : wasi.wasiImport;
    return { wasi, imports: { wasi_snapshot_preview1: imports } };
  };
  if (compiled) {
    const run = new RunFile((module, args, output) => {
      // What a program under test prints is `coil`'s to read, and it has no
      // standard input.
      const [out, err] = output
        ? [output.stdout, output.stderr].map((to) => new Pipe((bytes) => to.push(bytes.slice())))
        : [text(onStdout), text(onStderr)];
      const { wasi, imports } = start(args, output ? "" : stdin, out, err);
      return { wasi, instance: new WebAssembly.Instance(module, imports) };
    });
    root.contents.set(RUN, run);
  }
  const { wasi, imports } = start(["coil", ...args], stdin, text(onStdout), text(onStderr));
  const instance = await WebAssembly.instantiate(module, imports);
  try {
    return wasi.start(instance);
  } catch (e) {
    if (e instanceof WASIProcExit) return e.code;
    throw e;
  }
}
