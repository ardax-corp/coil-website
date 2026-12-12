---
title: "What's new: native code, float32, WebAssembly and more"
description: "Coil now runs every program as machine code. Since then: float32, seeded hashing, an embedding C API with hot reload, cross-compiling from any machine, compiled WebAssembly, signals, realtime functions, coil doc, a modern spool and a build tool."
date: 2026-12-12
---

# What's new: native code, float32, WebAssembly and more

The last post, [Counting instead of tracing](/blog/no-tracing-collector),
was about memory. A lot has landed in the three weeks since. The biggest
piece is that Coil no longer has a bytecode VM: every program runs as
machine code. Around it came new types, new targets, new tools and a long
run of performance work. This is the tour; each section links to the page
with the details.

## Native code replaces the VM

`coil app.coil` now compiles the program to machine code with
[Cranelift](https://cranelift.dev) when it starts, and keeps that code in a
cache so the next run starts almost as fast as a packaged executable.
`coil package` builds a real native executable ahead of time, linked
against the Coil runtime. Everything that has no machine code (compile-time
code, macros, `coil debug`) runs on the MIR interpreter, which executes the
same intermediate code with the same calling convention, so output, panics,
`defer` and `drop` behave the same on both.

This landed on `main` on December 5 as one merge of the long-running native
branch, together with the [reference counting](/blog/no-tracing-collector)
that replaced the tracing collector. One thing to know when upgrading: the
`.ccoil` archive format moved to a new major version, so archives built
before the change must be rebuilt.
[Native code](/docs/language/native-code) has the whole picture.

## Faster, measured

Every change in the performance work is checked on a benchmark it should
move. On our kernel benchmarks, packaged executables went from 1.51x Rust's
run time (geometric mean) on the day native code merged to 1.32x a week
later. On the larger "realistic" programs (JSON, logs, CSV, word counts),
Coil went from 3.4x to 2.0x Go's time. The wins came from many small
places: more calls inlined (callees with several exits, `else if`
conditions, small scan loops, methods from other modules), string length,
bytes and short comparisons read in place, byte scans 64 bytes at a time,
loops that keep values in registers, and range checks that collapse to one
compare or disappear.

## float32

`float` stays a 64-bit double and stays the default. Next to it there is
now [`float32`](/docs/language/types#float32), an IEEE single that rounds
exactly as C's `float` does, for graphics, audio and C APIs. A
`Vec<float32>` is stored packed, passes to C as a `float *` buffer without
copying, and its loops compile to vector instructions.

```coil
let samples: Vec<float32> = [0.5, -0.25, 1.0];
let gain: float32 = 0.8;
let loudest = samples[2] * gain;
```

## Hashing

Hash values are now seeded once per process, so `hash()` gives a different
number on each run and nobody can choose keys that collide in a `HashMap`.
Maps place keys with
a mixed, seeded probe start, string hashes and integer-keyed lookups inline
into the caller, and table cells shrank to one word. `COIL_HASH_SEED` fixes
the seed when you need a run to repeat. See
[Hash values](/docs/language/types#hash-values).

## Embedding Coil

A C, C++ or Rust program can now run Coil inside it through one C API, in
two ways: link a Coil-built static library into the host, or load a
compiled `.ccoil` at run time and reload it after a rebuild without
restarting the host. The program declares `extern fn`s for the host to
call and calls back through `extern` blocks.
[Embedding Coil](/docs/language/host-natives) walks through both.

## IO traits

Reading and writing now go through three small traits, `io::Read`,
`io::Write` and `io::Close`. Streams implement them, a TLS stream from the
`tls` package does too, and so can a class of your own; the `io::sync` and
`io::buffered` helpers take any reader or writer.
[Files & IO](/docs/manual/tutorial/10-files-and-io) shows them in use.

## Cross-compiling and WebAssembly

`coil package --target` builds an executable for another OS or CPU from any
machine: a Windows `.exe` and macOS binaries from Linux, or a fully static
Linux binary from a Mac. Coil links them itself with lld and a small link
kit per target, so there is no C compiler, SDK or zig to install:

```sh
spool target add x86_64-pc-windows-gnu
spool build --target x86_64-pc-windows-gnu
```

Executables now target a baseline CPU (x86-64-v3 or Armv8.0) rather than
the build machine's, so they run on machines other than yours;
`--target-cpu` picks another level. See
[Cross-compiling](/docs/language/cross-compiling).

`--target wasm32-wasip1` packages a program as one `.wasm` for wasmtime or
Node, and Coil now compiles MIR straight to WebAssembly instead of
interpreting it. When the compiler landed it already took 97% of the
function bodies in the examples, and generators, task waits and vector
loops followed; whatever it does not take runs on the interpreter in the
same module. The [playground](/playground) runs compiled code too:
`fib(35)` takes 0.62 s there, compile included, against 2.06 s
interpreted.

## Signals and child processes

Ctrl+C and `SIGTERM` used to end a program on the spot, skipping every
`defer`. Now `signal::on` registers a handler that decides what happens,
and stopping unwinds every thread and task with their `defer`s run:

```coil no_run
use signal::{Signal, Action};
use io::sync::println;
use clock::sleep_ms;

fn main() {
    let _ = signal::on(Signal::Interrupt, fn (Signal s) => Action::Default);
    defer {
        let _ = println("cleaned up");   // runs on Ctrl+C too
    }
    sleep_ms(60000);
}
```

Blocking reads, `recv`, `Child::wait` and sleeps wake for a stop. Child
processes got `terminate`, `interrupt`, process groups and
`stop_with_parent`, and a dropped child that is still running is reaped
instead of left as a zombie. See [Signals](/docs/language/signals).

## Realtime functions

`#[realtime]` marks code with a deadline, such as an audio callback: while
it runs, no cycle collection starts on its thread and auto-par never makes
it wait, and the runtime reports any allocation or blocking call it makes.
`SharedBuffer<float32>` hands samples between threads without copying. See
[Realtime functions](/docs/language/realtime).

## More of C

The FFI gained `#[symbol("c_name")]` to bind a declaration to another C
symbol, structs by pointer (`readonly S`, `mut S`), arrays of structs and
of sized integers passed as packed C arrays, pointer fields, and C function
pointer types. [Calling C](/docs/manual/tutorial/16-ffi) covers each.

## Contracts the optimizer uses

A contract the compiler checks is now also a fact it builds on: a readonly
class invariant such as `self.size >= 0`, or `ensures result >= 0`, lets a
range check fold to one compare or vanish. See
[Contracts the optimizer uses](/docs/language/contracts#contracts-the-optimizer-uses).

## Tools

- **`coil doc`** turns `///` and `//!` comments into HTML, Markdown or man
  pages, with themes, and `coil doc show` reads them in the terminal. This
  site's [reference](/docs/reference) is now generated by it. See
  [Documentation](/docs/language/documentation).
- **Tab completion** for bash, zsh, fish, PowerShell, elvish, nushell and
  Clink: `coil completions SHELL`, or `spool setup --completions` to set it
  up for coil, spool and wire at once.
- **spool** is self-contained: it downloads over its own HTTPS client with
  progress bars, checks every download's SHA-256, installs and updates coil
  and itself with `spool setup` and `spool self-update`, and `spool doctor`
  shows what it found in a terminal UI. It now installs on Windows and Intel
  Macs too. See [Installing spool](/packages/spool/install).
- The runtime library ships beside `coil` as `libcoil.a` in every release.
- The language server answers completion and hover faster and no longer
  flashes highlighting while you type.
- **wire**, a build tool for projects with more than one step, has its own
  post: [Coil now has a build system - wire](/blog/coil-now-has-a-build-system-wire).

Next up is more of the same: closing the gap on realistic programs, and
whatever the people writing Coil run into.
