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

It takes up to 16 parameters and returns one value or nothing. Each is one of:

| Coil type | C type | |
|-----------|--------|---|
| `int` | `int64_t` | |
| `float` | `double` | |
| `bool` | `bool` | |
| `ptr` | `void *` | |
| `string` | `const char *` | A parameter is copied for the call. A result stays valid until the next `extern fn` on the thread returns a string; copy it to keep it. |
| a class | `coil_handle` | The host holds the object until it releases the handle. |
| an `extern struct` `T` | `const T *` | Copied into a record for the call. A `T` result is written through a last parameter `T *out`, and the C function returns `void`. |

It cannot be generic or a generator, and it is declared in the program's
entry file. In Coil it is an ordinary function too.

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

In a spool project, `kind = "lib"` under `[package]` makes `spool build` do
this, into `target/lib<name>.a` and `target/<name>.h`. `kind = "module"`
builds `target/<name>.ccoil` for [loading](#loading-a-program) instead.

The library carries debug info for the Coil code, so a native debugger
(gdb or lldb) or a profiler in your host can work with it:

- It shows Coil function names, and a breakpoint at `game.coil:12` stops
  there.
- A backtrace walks through Coil frames into your host's.
- `info locals` and `print` show a function's parameters and `let`
  bindings. An `int`, `float`, `bool` or `byte` shows as a value. A string,
  class instance or array shows as a pointer to its type; its fields are
  not described yet.

Where the optimizer kept a value in no register or slot, the debugger says
`<optimized out>`. A function inlined into another has no frame of its own.
Build with `-O g` to keep more. An executable that `coil package` links
keeps the debug info with `--strip-symbols none`.

The host's own functions that Coil calls go in an `extern` block, linked with
`--link-static` (they stay undefined symbols in the library, and the host's
link provides them). Host code that Coil calls may call an `extern fn` back.

## The runtime

| Function | What it does |
|----------|--------------|
| `coil_runtime_new()` | Starts the program: its statics are set up, and the runtime is attached to the calling thread. Returns `NULL` if it cannot start. |
| `coil_runtime_free(rt)` | Releases the runtime's handles, runs what is left to drop, waits for threads the program started, and frees the runtime. |
| `coil_runtime_set_heap_limit(rt, bytes)` | Caps the runtime's heap (`0`: no cap). A call that outgrows it panics with "heap limit exceeded". |
| `coil_thread_attach(rt)` / `coil_thread_detach()` | Moves the runtime to another thread. Only one thread may call into it at a time. |
| `coil_runtime_panicked(rt)` | `1` if a call panicked. A panicked runtime runs no more Coil, and its calls return `0`. |
| `coil_runtime_clear_panic(rt)` | Lets calls run again after a panic. |
| `coil_last_error()` | What went wrong last on this thread, or `NULL`. |
| `coil_handle_release(h)` | Releases a handle; `0` if it was not a live one. |
| `coil_export_lookup(name)` | The `extern fn` of that name, or `NULL`. |

A panic in an `extern fn` prints its message and backtrace, as any panic does,
and the call returns `0`; it never unwinds into the host. An `extern fn`
called on a thread with no runtime attached returns `0`, and
`coil_last_error()` says why.

### Several runtimes

A process may start several runtimes. Each has its own statics, heap and
handles; an `extern fn` runs on the runtime attached to the calling thread:

```c
coil_runtime *a = coil_runtime_new();
coil_runtime *b = coil_runtime_new();   /* now b is attached */
coil_runtime_set_heap_limit(b, 64 << 20);

coil_thread_attach(a);
add(5);                                 /* a's statics */
coil_thread_attach(b);
add(1);                                 /* b's own */
```

A handle belongs to the runtime that made it: passed to another runtime's
call, it names nothing, and the call returns `0`.

When a call outgrows the heap limit, the runtime first collects; if the heap
is still over, the call panics and returns `0`. `coil_runtime_clear_panic`
lets calls run again, with the same limit.

## Objects as handles

A class instance an `extern fn` returns reaches the host as a `coil_handle`.
The host passes it back to other `extern fn`s, and releases it when it is
done:

```coil
class Player {
    pub name: string,
    pub hp: int,
}

extern fn spawn(string name, int hp) -> Player {
    return new Player(name, hp);
}

extern fn hit(Player p, int damage) -> int {
    p.hp = p.hp - damage;
    return p.hp;
}
```

```c
coil_handle p = spawn("ana", 10);
hit(p, 3);
coil_handle_release(p);   /* the Player's drop runs once nothing else holds it */
```

A released handle names nothing, even after a new object takes its place: an
`extern fn` given one returns `0` and `coil_last_error()` says why. Any thread
may release a handle. `coil_runtime_free` releases those still held.

## Structs

`--emit` declares each `extern struct` in the header, laid out as the runtime
lays it out:

```coil
extern struct Vec2 {
    x: float,
    y: float,
};

extern fn grow(Vec2 v, float k) -> Vec2 {
    return { x: v.x * k, y: v.y * k };
}
```

```c
typedef struct Vec2 { double x; double y; } Vec2;   /* in the header */
void grow(const Vec2 *, double, Vec2 *out);          /* in the header */

Vec2 v = {1.0, 2.0}, w;
grow(&v, 2.0, &w);   /* w is {2.0, 4.0} */
```

A null struct pointer makes the call return without running Coil, and
`coil_last_error()` says why.

## Loading a program

A host can also load a compiled program at run time and reload it after a
rebuild, without relinking. Build the program with `coil compile`, and link
the host with `libcoil_load.a` instead of a packaged library:

```sh
coil compile game.coil -o game.ccoil
cc host.c libcoil_load.a -o host -ldl -lpthread -lm   # Linux
```

```c
coil_runtime *rt = coil_runtime_load("game.ccoil");   /* compiles it and runs its startup */
int64_t (*add)(int64_t) = (int64_t (*)(int64_t))coil_runtime_lookup(rt, "add");
add(1);

if (coil_runtime_reload(rt, "game.ccoil")) {           /* after a rebuild */
    add = (int64_t (*)(int64_t))coil_runtime_lookup(rt, "add");
}
```

| Function | What it does |
|----------|--------------|
| `coil_runtime_load(path)` | Loads a `.ccoil`, compiles it and starts it, attached to the calling thread. `NULL` if it cannot, and `coil_last_error()` says why. |
| `coil_runtime_reload(rt, path)` | Starts the new build in `rt`'s place, then frees the old one. `rt` keeps its address and heap limit. Returns `0` and keeps the old one running if the new build cannot start. |
| `coil_runtime_lookup(rt, name)` | The `extern fn` of that name in `rt`, or `NULL`. |

After a reload, look the functions up again: the old ones, and the old
program's handles, name nothing. The new program starts with fresh statics;
to keep state across a reload, have the old program hand it to the host
through an `extern fn` before it, and the new one take it back after.

A loaded program's debug info goes to gdb as well, on Linux and other ELF
platforms, through gdb's JIT interface. A breakpoint set before the load,
such as `break game.coil:12`, stops in the loaded code. A reload replaces
the old program's debug info with the new one's. The interface allows one
JIT per process, so a host that also links LLVM's JIT cannot link
`coil-load` beside it.

The header `coil package --emit lib` writes for the same program declares
its functions and structs; define `COIL_LOAD` before including it to declare
the loading functions too.

## Frames, memory and threads

A game calls into Coil every frame and wants the pauses, the memory and the
threads under its own control. All of this is optional.

```c
/* Before the first runtime: */
coil_set_chunk_allocator(map, unmap, user);   /* the heap's memory from your allocator */
coil_set_thread_starter(start, user);         /* Coil's threads from your job system */
coil_set_worker_threads(0);                   /* or no worker threads at all */

coil_runtime *rt = coil_runtime_new();
coil_runtime_set_auto_collect(rt, 0);

/* Every frame, after the calls: */
coil_runtime_collect(rt);
coil_stats s;
coil_runtime_stats(rt, &s);
```

| Function | What it does |
|----------|--------------|
| `coil_runtime_set_auto_collect(rt, on)` | `0`: cycles are collected only when you call `coil_runtime_collect`. Objects that are not in a cycle are still freed as soon as nothing uses them. |
| `coil_runtime_collect(rt)` | Collects cycles now. `0` while a call is running on the runtime or after a panic. |
| `coil_runtime_stats(rt, &s)` | Fills a `coil_stats`: `heap_bytes`, `heap_limit` (`0`: none), `live_objects`, `collections` and `handles` (the ones you hold). |
| `coil_set_chunk_allocator(map, unmap, user)` | The heap takes its chunks from `map(len, user)`, which returns `len` zeroed bytes aligned to 4096 (or `NULL`), and gives them back with `unmap(ptr, len, user)`. |
| `coil_set_thread_starter(start, user)` | Coil starts its threads with `start(entry, arg, name, stack, user)`, which runs `entry(arg)` on a new thread and returns `0` (anything else: it could not). `name` and `stack` are hints. |
| `coil_set_worker_threads(n)` | Worker threads per runtime, 1 to 512. With `0` none start: a thread the program spawns runs when it is joined, on the joining thread. |

The last three apply to the whole process. Call them before the first runtime
starts; afterwards they return `0`.

## Finding an `extern fn` by name

`coil_export_lookup("hit")` returns the function, or `NULL`. Cast it to its
type from the header:

```c
int64_t (*hit_fn)(coil_handle, int64_t) = (int64_t (*)(coil_handle, int64_t))coil_export_lookup("hit");
```

## Not yet

- Calling C libraries from a loaded program, and running one without a JIT.
- A step budget per call.
- Passing slices to the host.
- A time limit for one cycle collection.

---

## Related

- [FFI](/docs/reference/ffi)
- [Native code: linking it yourself](/docs/language/native-code#linking-it-yourself)
- [FFI tutorial](/docs/manual/tutorial/16-ffi)
