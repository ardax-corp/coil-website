---
title: Embedding Coil
description: "How Coil and a host application call each other today: a Coil program calls C through `extern` blocks, and C calls back into Coil during those calls."
---

# Embedding Coil

A Coil program can drive a host library written in C, C++, Rust or any
language with a C ABI. The host cannot yet drive Coil from its own `main`:
exported functions and a runtime lifecycle are being built, and this page
will describe them when they land.

## What works today

| Direction | How | Limits |
|-----------|-----|--------|
| Coil calls the host | An [`extern` block](/docs/reference/ffi) names the library and its functions. AOT executables bind it at link time. | C types only: integers, `float` (64-bit), `bool`, `ptr`, strings, bytes, `extern struct`. |
| The host calls Coil | Pass a top-level Coil function where the C function takes a function pointer ([callbacks](/docs/manual/tutorial/16-ffi#callbacks)). | Up to five `int`, `float`, `bool`, `ptr` or `string` parameters. The host may call it only while a Coil call into that library is running, on the same thread; a call at any other time ends the process. |

So the host application's main loop lives in Coil: Coil calls into the
host each frame, and the host calls Coil back from inside those calls.

```coil ignore
extern "engine" {
    fn engine_run(fn(float dt) on_frame) -> int;
}

fn on_frame(float dt) {
    // game logic, called by the engine during engine_run
}

fn main() {
    let _ = engine_run(on_frame);
}
```

## What is not there yet

- A Coil function the host can call from its own `main` or thread.
- Starting and stopping the Coil runtime from the host, and more than one
  runtime in a process.
- Loading or reloading a compiled `.ccoil` from a running host.
- Registering Rust closures as Coil functions. The interpreter-era
  `Pipeline::register_host_native` API was removed with the bytecode VM;
  use an `extern` block against a C-ABI function instead.

---

## Related

- [FFI](/docs/reference/ffi)
- [FFI tutorial](/docs/manual/tutorial/16-ffi)
- [Project config — `[ffi]`](/docs/language/project-config#ffi)
