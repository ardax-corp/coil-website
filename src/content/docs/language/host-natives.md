---
title: Embedding Coil
description: "A host application written in C, C++ or Rust runs Coil: it calls the program's `extern fn`s, and Coil calls the host through `extern` blocks."
---

# Embedding Coil

A host application (a game engine, a tool) can own `main` and run Coil
inside it. The program declares `extern fn`s for the host to call, and calls
the host back through [`extern` blocks](/docs/reference/ffi).

## `extern fn`

An `extern fn` is a Coil function with a C symbol of its name:

```coil
static let total: int = 0;

extern fn update(float dt, int frame) -> int {
    total = total + frame;
    return total;
}

extern fn greet(string name) {
    // ...
}
```

It takes up to five `int`, `float`, `bool`, `ptr` or `string` parameters and
returns an `int`, `float`, `bool`, `ptr` or nothing, the same as a
[C callback](/docs/manual/tutorial/16-ffi#callbacks). It cannot be generic or
a generator, and it is declared in the program's entry file. In Coil it is an
ordinary function too.

## Building and linking

Package a program without `main` as a static library. `coil package` writes
a header beside it and prints the `cc` line:

```sh
coil package game.coil --emit lib -o libgame.a     # also writes game.h
cc host.c libgame.a -o host -Wl,--gc-sections -ldl -lgcc_s -lutil -lrt -lpthread -lm -lc
```

```c
#include <stdio.h>
#include "game.h"

int main(void) {
    coil_runtime *rt = coil_runtime_new();   /* runs the program's startup */
    if (!rt) {
        printf("%s\n", coil_last_error());
        return 1;
    }
    for (int frame = 0; frame < 4; frame++) {
        update(0.016, frame);
    }
    greet("host");
    coil_runtime_free(rt);
    return 0;
}
```

The host's own functions that Coil calls go in an `extern` block, linked with
`--link-static` (they stay undefined symbols in the library, and the host's
link provides them). Host code that Coil calls may call an `extern fn` back.

## The runtime

| Function | What it does |
|----------|--------------|
| `coil_runtime_new()` | Starts the program: its statics are set up, and the runtime is attached to the calling thread. Returns `NULL` if it cannot start, or if a runtime already started in this process. |
| `coil_runtime_free(rt)` | Runs what is left to drop, waits for threads the program started, and frees the runtime. |
| `coil_thread_attach(rt)` / `coil_thread_detach()` | Moves the runtime to another thread. Only one thread may call into it at a time. |
| `coil_runtime_panicked(rt)` | `1` if a call panicked. A panicked runtime runs no more Coil, and its calls return `0`. |
| `coil_runtime_clear_panic(rt)` | Lets calls run again after a panic. |
| `coil_last_error()` | What went wrong last on this thread, or `NULL`. |

A panic in an `extern fn` prints its message and backtrace, as any panic does,
and the call returns `0`; it never unwinds into the host. An `extern fn`
called on a thread with no runtime attached returns `0`, and
`coil_last_error()` says why.

## Not yet

- More than one runtime in a process, and loading or reloading a `.ccoil`
  while the host runs.
- Passing Coil objects, slices or structs to the host, and calling an
  `extern fn` by name.
- Running the program's threads on the host's job system.

---

## Related

- [FFI](/docs/reference/ffi)
- [Native code: linking it yourself](/docs/language/native-code#linking-it-yourself)
- [FFI tutorial](/docs/manual/tutorial/16-ffi)
