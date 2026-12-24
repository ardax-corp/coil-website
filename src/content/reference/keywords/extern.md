---
slug: "keywords/extern"
title: "extern"
description: "Binds C functions from a native library at compile time: extern \"lib\" { fn …; }."
module: "keywords"
kind: "keyword"
name: "extern"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/keywords.md#L635"
order: 25
---

Binds C functions from a native library at compile time: `extern "lib" { fn …; }`.

Each declaration is a signature ending in `;`, called like an ordinary
function. The compiler loads the library and declares the functions for you,
panicking with a clear message if that fails. A trailing bare `...` marks C
varargs. The library stem is gated: the build needs
`--allow-dload STEM`, and the run a `--dload-pin` or `--dload-trusted` for
it. `extern "c"` binds the C library the process already has (no file,
no pin) and needs `--allow-libc` instead: C functions reach past every
other grant. The same grant covers the system libraries the OS ships:
macOS frameworks (`extern "CoreFoundation"`, `extern "CoreServices"`) and
Windows system DLLs (`extern "kernel32"`), loaded from the system's own
directory. A block for another system's library fails when the program
starts, so gate it with `comptime if`. Process-exec symbols (`system`,
`execve`, `syscall`, `fork`, `dlsym`, `WinExec`, `LSOpen…`, …) still need
`--allow-ffi-exec`. `extern struct Name { … };`
declares a C struct passed by value.

```coil
extern "sum" {
    fn sum(int a, int b) -> int;
    fn sum_n(int n, ...) -> int;
}

fn main() {
    let n = sum(40, 2);
}
```

## See also

- [`fn`](/docs/reference/keywords/fn): Declares a function, a method, or (written in an expression) an anonymous function.
- [`let`](/docs/reference/keywords/let): Declares a mutable local variable.
- [`mut`](/docs/reference/keywords/mut): Borrows a place instead of copying it: the new name reaches the same object.
- [`const`](/docs/reference/keywords/const): Declares a binding that cannot be reassigned: a local, a module constant, or a class field that is set only by `new`.
- [`static`](/docs/reference/keywords/static): Declares a module-level or class-level slot shared by the whole program, or a method without `self`.
- [`readonly`](/docs/reference/keywords/readonly): A read-only view of a value: nothing reachable through it can be changed.
- [`if`](/docs/reference/keywords/if): Runs a block when a `bool` condition is true.
- [`else`](/docs/reference/keywords/else): Introduces the branch of an `if` that runs when its condition is false (or its pattern does not match).
