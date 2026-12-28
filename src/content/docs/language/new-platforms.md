---
title: "Platforms of your own: `target.toml`"
description: "Build a Coil program for a platform coil has no target for, such as an in-house board, a new OS or a device whose SDK you cannot share: describe it in a target.toml, implement the small C table the runtime calls, and link with the platform's own tools."
---

# Platforms of your own

The [built-in targets](/docs/language/cross-compiling#targets) cover Linux,
Windows, macOS, Android, iOS and WebAssembly. For a platform not on that
list, such as an in-house board, a new operating system or a device whose
SDK is private, you describe the target in a file and link the output with
the platform's own tools. Nothing about the platform has to be added to coil.

It takes three parts:

1. a `target.toml` that tells coil which CPU, object format and calling
   convention to build for;
2. an implementation of `coil_platform.h`, about thirty C functions through
   which the runtime reaches the system;
3. the platform's own compiler and linker, which link the two with your
   program.

## Describing the target

```toml
format = 1
name = "my-board"       # used in output names and to find the file
arch = "aarch64"        # aarch64 | x86_64
object = "elf"          # elf | macho | coff
c_abi = "aapcs64"       # aapcs64 | apple-arm64 | sysv64 | win64
cpu = []                # CPU features or levels; empty: coil's default
os_name = "myos"        # what target::os() returns in the program
env = ""                # what target::env() returns (optional)
link = "none"           # coil links nothing: the platform's tools do
```

These pairs of architecture, object format and calling convention are
supported: aarch64 with elf and aapcs64, or macho and apple-arm64; x86_64
with elf or macho and sysv64, or coff and win64. Unknown keys are refused,
so a typo does not slip through.

Pass the file's path to `--target`, or keep it at
`targets/<name>/target.toml` (where coil looks for
[link kits](/docs/language/cross-compiling#without-spool)) and pass the name:

```sh
coil package --target ./board.toml --emit lib game.coil -o out/libgame.a
coil package --target my-board --emit obj game.coil -o out/game.o
```

Only `--emit lib` and `--emit obj` work, since coil does not link for such a
target. Each writes `game.h` beside the output: the C API of the program's
[`extern fn`s](/docs/language/native-code) and of its runtime.

In the program, `comptime if target::os() == "myos"` picks code for the
platform ([code for one target](/docs/language/cross-compiling#code-for-one-target)).
`target::family()` is `"platform"` for an OS the runtime has no support of
its own for.

## The platform layer

When `os_name` is not an OS the runtime knows (linux, android, macos, ios,
freebsd, windows), the runtime reaches the system only through the functions
of `coil_platform.h`. `coil package` writes this header beside the output
too. The port implements them in C, or in anything that links as C:

| Group | What the runtime asks for |
|---|---|
| Memory | map, unmap and protect pages; the page size |
| Threads | start, join and identify threads; yield; the bounds of the current stack; how many CPUs |
| Locks | a lock and a condition variable (with a deadline), each in 64 bytes the runtime provides |
| Thread-local values | keys with a destructor |
| Time | a monotonic clock and the wall clock in nanoseconds; sleep |
| The rest | write to standard output and error; random bytes; `errno`; the environment |

Besides these, the runtime calls only what every C library has: `malloc`,
`calloc`, `realloc`, `free`, `memcpy`, `memmove`, `memset`, `memcmp`,
`strcmp`, `fmod`, `pow`, `abort`, `exit` and `atexit`. The header documents
each function.

Everything else works as on other platforms: tasks, threads, channels,
generators, auto-par and the memory strategies. Pipes between threads and
environment variables live in the runtime's own memory. Files, sockets,
child processes, signals and the terminal are not part of the table: there
those calls return an `IoError` (the OS's `ENOSYS`), and standard input
reads as empty.

## When the platform owns `main`

Many platforms start the program through a function of their own instead of
`main`: SDL3's `SDL_main`, a native Android activity's `android_main`, or a
device SDK's entry point. Define that function as an `extern fn`, under
`comptime if` when it differs between platforms, and leave out `fn main`:

```coil
fn run() {}

comptime if target::os() == "myos" {
    extern fn board_main() -> int {
        run();
        return 0;
    }
} else {
    extern fn SDL_main(int argc, ptr argv) -> int {
        run();
        return 0;
    }
}
```

The platform calls the function by that name. On the first call the runtime
starts itself, so no `coil_runtime_new()` is needed first.

## Checking a port

Coil's own CI describes Linux as an unknown OS in a `target.toml`, implements
`coil_platform.h` with libc and POSIX threads, and runs the test suite both
ways: the outputs must match. A port can do the same on its own hardware
with its own programs.
