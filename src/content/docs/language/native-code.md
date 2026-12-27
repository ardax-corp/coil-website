---
title: "Native code: JIT and AOT"
description: "How Coil runs programs as machine code: compiled when the program starts, or ahead of time with `coil package`. The MIR interpreter covers what has no machine code."
---

# Native code

Coil compiles a program to MIR, its typed intermediate code, and
[Cranelift](https://cranelift.dev) turns the MIR into machine code. There
are two engines for that MIR: native code, which runs your programs, and
the [MIR interpreter](#the-mir-interpreter), which runs what has no machine
code. Output, panics (message, location and backtrace), exit status, tasks,
generators, `defer` and `drop` behave the same on both.

| How you run it | What runs |
|---|---|
| `coil app.coil` | native code, compiled when the program starts |
| `coil compile app.coil -o app.ccoil`, then `coil run app.ccoil` | native code, compiled from the archive when it starts |
| `coil package app.coil -o app` | a native executable, compiled ahead of time |
| `coil package --no-aot app.coil -o app` | the JIT runner with the program inside, compiled when it starts |
| `coil --mir app.coil` | the MIR interpreter |

## JIT

```sh
coil --root ~/coil-stdlib/src app.coil
```

compiles the program to MIR, turns the MIR into machine code and runs it.
Making machine code takes a few milliseconds for a small program and more for
a large one, so Coil keeps it: a second run of the same program loads the
machine code from the [code cache](/docs/language/cli#code-cache) and starts
almost as fast as a [native executable](#native-executables).

`coil compile` writes a `.ccoil` archive with the program's MIR and data
(not machine code), so any machine with the same `coil` can run it:

```sh
coil compile --root ~/coil-stdlib/src app.coil -o app.ccoil
coil run app.ccoil
```

## Native executables

`coil package` links the program's machine code with the Coil runtime into
one executable, so nothing is compiled when it starts. It is smaller and
starts faster than the JIT runner, which `--no-aot` builds instead: the
`coil-embed` runner with the program's MIR inside. If a function cannot be
compiled to machine code, `coil package` stops with an error naming it and
why, with or without `--no-aot`.

Linking needs a C compiler (`cc`; on Windows, a mingw-w64 toolchain). Where it
cannot link, `coil package` stops with an error; `--no-aot` builds the JIT
runner instead.
`--target` builds for another operating system or CPU, linked with lld and
no C compiler ([Cross-compiling](/docs/language/cross-compiling)).

### The runtime

The runtime in a native executable is written in Coil and compiled with the
program: only the parts the program uses are linked, and a stripped hello
world is about 200 KB on Linux. The first package for a target compiles the
runtime, which takes a few seconds; later ones reuse it.

`--runtime rust` links the runtime written in Rust instead, the one
`coil FILE` runs on. It comes from `libcoil.a`, which every coil release ships
beside `coil` (`COIL_RT_LIB` points at another). Programs behave the same on
both. Where the Coil runtime cannot run a program, `coil package` stops with an
error that names the flag.

```sh
coil package app.coil -o app                  # the runtime written in Coil
coil package app.coil -o app --runtime rust   # the one written in Rust
```

In a spool project, `runtime = "rust"` under `[build]` in `coil.toml` does the
same.

### Linking it yourself

`--emit` stops before the link, so your own build can do it, with your own
code beside the program:

```sh
coil package --emit obj app.coil -o app.o     # an object
coil package --emit lib app.coil -o libapp.a  # a static library
```

Both hold everything the program needs, and `coil package` prints the `cc`
line to link them. The runtime is inside, so each is the only Coil input
(with `--runtime rust`, an object links with `libcoil.a` too):

```sh
cc libapp.a -o app -Wl,--gc-sections -ldl -lgcc_s -lutil -lrt -lpthread -lm -lc
```

An `extern` block named with `--link-static` becomes an undefined symbol for
that link, so C code linked beside the program provides it. A program with a
`main` links into a Coil program, with Coil's `main`. A program without one is
a library for a C, C++ or Rust application whose own `main` calls the
program's `extern fn`s ([Embedding Coil](/docs/language/host-natives)).
`--emit` also writes a C header beside its output (`libapp.a` and `app.o` get
`app.h`) declaring the runtime's API and each `extern fn`.
`--no-aot` and `--link-arg` don't apply, because `--emit` needs native code
and leaves the link to you.

The executable leaves out the runtime's debug info by default.
`--strip-symbols all` also drops its symbol table (the smallest file), and
`--strip-symbols none` keeps both, for a native debugger or profiler.
Panic backtraces come from the program's own line table (`-g`), so they
read the same at every level.

### Which CPUs it runs on

By default the executable runs on any x86-64 CPU with AVX2 (x86-64-v3:
Intel since Haswell in 2013, AMD since 2015), any 64-bit Arm CPU, and any
Apple silicon Mac. A program packaged on a new machine still runs on an older
one of that level. `--target-cpu` chooses otherwise:

```sh
coil package app.coil --target-cpu native     # this machine's CPU, every feature it has
coil package app.coil --target-cpu x86-64-v2  # older x86-64 CPUs, Atom-class Celerons and Pentiums
coil package app.coil --target-cpu x86-64     # every x86-64 CPU
```

`native` or a newer CPU makes float and vector loops faster where the CPU has
wider or newer instructions, but the executable may stop with an illegal
instruction on a CPU without them. Use one when you know which machines run
it. `coil FILE`, `coil run` and `--no-aot` packages compile on the machine
that runs the program, so they always use its CPU's features.

### Shared libraries

A native executable links each shared library an `extern` block names (one
with an `--ffi-native` row) by name, as a C program would: the system's loader
opens it when the program starts, and each call goes straight to the C
function. `coil package` checks the library's sha256 against its pin
(`--dload-pin`, the lock in a spool project) at that link and fails on a
mismatch. At start the library is trusted by name.

```sh
coil package app.coil -o app --allow-dload sum --dload-pin sum=<sha256> \
  --ffi-native name=sum,version=1.0.0,path=native
./app   # finds libsum.so (libsum.dylib, sum.dll) beside it
```

The loader looks beside the executable, in its `lib/` and on the system's
library path (on Linux `LD_LIBRARY_PATH`, `/usr/lib`, …). Windows does not look
in `lib/`: put the DLL beside the executable or in a directory on `PATH`.
Without the library the program does not start. The natives cache is not
searched for a linked library.

With `--runtime rust` on macOS and Windows, the program opens its shared
libraries itself when it starts, through the `dload` gate, with their hash
checked then.

### Linking C libraries statically

An [`extern` block](/docs/manual/tutorial/16-ffi) loads its library when
the program starts. A native executable can carry the library instead:
pass its static archive with `--link-static`, and the program runs where
no shared library is installed.

```sh
cc -c -fPIC sum.c -o sum.o && ar rcs libsum.a sum.o
coil package app.coil -o app --allow-dload sum --dload-trusted sum --link-static libsum.a
./app   # `extern "sum"` resolves from the executable
```

- `--link-static PATH` names the library by its file (`libsum.a` and
  `sum.lib` are `sum`); `--link-static sum=PATH` names it yourself.
- `--link-arg ARG` passes an argument to the linker, such as `-lm` for a
  library the archive itself needs.
- A statically linked library needs no `--ffi-native` entry and is not
  looked up on the target. Compiling the `extern` block still needs
  `--allow-dload`.
- It works only for native executables: with `--no-aot` or `--runner`,
  `coil package` refuses it.

### WebAssembly (wasm32-wasip1) {#webassembly}

`coil package --target wasm32-wasip1` builds one `.wasm` file that runs the
program under any [WASI](https://wasi.dev) preview 1 host, such as
[wasmtime](https://wasmtime.dev) or Node:

```sh
coil package --root ~/coil-stdlib/src --target wasm32-wasip1 app.coil   # writes app.wasm
wasmtime --dir . app.wasm first-arg second-arg
```

Your program's functions are compiled to WebAssembly code inside the module,
next to the [MIR interpreter](#the-mir-interpreter), which runs the few
functions the WebAssembly compiler does not take yet. That is several times
faster than interpreting the whole program (`fib(35)` takes about 0.14s
under Node instead of 2.6s), though still slower than a native executable.
`--no-aot`, or `COIL_WASM_CODEGEN=0` while packaging, leaves the program to
the interpreter alone. Output, panics, exit status and permissions work as
they do natively (grants are fixed when you package, as for any packaged
program). It needs `coil-embed.wasm`, the WebAssembly runner, in
`targets/wasm32-wasip1/` beside `coil` (or `~/.coil/targets/wasm32-wasip1/`);
releases publish it as `coil-embed-wasm32-wasip1.wasm`, and `--runner PATH`
names another copy.

A program's `extern fn`s are exports of the module, which a host calls
after `main` returns, and [the browser](/docs/language/mobile-and-web#the-browser)
has its own target, `wasm32-unknown-emscripten`.

What a WASI program cannot do:

| Area | On wasm32-wasip1 |
|------|------------------|
| Files | Only in directories the host opens for it (`wasmtime --dir .`); no symlinks. |
| Threads | No OS threads. A `thread::spawn` job runs on the one thread when something waits for it (`join`, a `recv` on an empty channel, the end of `main`); a wait nothing can satisfy fails instead of hanging. Auto-par runs sequentially. Tasks work. For threads, package for `wasm32-wasip1-threads` ([WebAssembly with WASI](/docs/language/mobile-and-web#webassembly-with-wasi)). |
| FFI | No shared libraries: C is linked into the module (`--allow-libc` for the C library, `--link-static` for others; see [WebAssembly with WASI](/docs/language/mobile-and-web#webassembly-with-wasi)). `--ffi-native` and `--emit` are refused for this target. |
| Sockets | `io::net` calls fail (WASI preview 1 has no sockets). |
| Processes | Starting a program fails; `process::id` is not available. |
| Terminal | Nothing is a terminal; raw mode fails. |

## The MIR interpreter

The interpreter runs MIR directly, with no machine code. It is much slower
than native code. It runs:

- compile-time code and macros, while compiling. A `const` computed then is
  stored in the program and restored at start;
- `coil debug`;
- in WebAssembly builds, such as the [playground](/playground) and programs
  packaged with [`--target wasm32-wasip1`](#webassembly), the functions their
  compiled WebAssembly code does not cover, and every function under a WASI
  host that cannot load compiled code;
- `coil mutate`, which counts steps to stop a change that makes a test run
  forever;
- `--cow-report`, on `coil <file.coil>` and `coil run`;
- `--mir` on `coil <file.coil>` and `coil run`, and `coil test --engine mir`,
  when you ask for it. A source file runs unoptimized unless you pass a
  profile (`--release`, `--profile NAME`);
- a program with a function native code refuses, which `coil <file.coil>` and
  `coil run` warn about.

Functions that call the host (files, sockets, processes, FFI) call the same
runtime code on both engines, so permissions, task switching and errors are
the same.

## When values are freed

A value stays alive only until its last use, so it can be freed while the
variable that held it is still in scope. Correct programs see no
difference, but a [`gc::Weak`](/docs/reference/gc/Weak) handle can be
cleared before the function returns. A class with a
[`drop`](/docs/language/memory#when-memory-comes-back) keeps its object to
the end of the scope that owns it, and a variable holding a
[`gc::Root`](/docs/reference/gc/Root) pin stays alive until its function
returns. Both engines follow these rules.

## Seeing what ran

```sh
COIL_NATIVE_STATS=1 coil app.coil   # counts on stderr
COIL_NATIVE_STATS=2 coil app.coil   # plus each compiled function
```

`coil test` runs a suite as native code. `coil test --engine mir` runs it on
the interpreter, to check a library behaves the same on both.
