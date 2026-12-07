---
title: "Realtime functions: `#[realtime]`"
description: "Mark code with a deadline, such as an audio callback: the runtime keeps cycle collection and auto-par waits out of it and reports allocations and blocking calls it makes."
---

# Realtime functions

Some code has a deadline every few milliseconds and must never pause at a
moment it did not choose. An audio callback is the usual case: if it misses
its deadline, the sound glitches. Mark such a function `#[realtime]`:

```coil
use thread::SharedBuffer;

#[realtime]
fn mix(SharedBuffer<float> out, int frames) {
    let i = 0;
    while i < frames {
        out.set(i, 0.0);
        i += 1;
    }
}

fn main() {
    let out: SharedBuffer<float> = SharedBuffer::new(256);
    mix(out, 256);
}
```

The attribute does not change what the function computes. While a call is
running on a thread, it changes these things:

- **No automatic cycle collection.** Allocation pressure does not start a
  collection on the thread's heap until the call returns.
  `gc::set_auto_collect(false)` does the same for a whole thread.
- **No waiting on other threads for auto-par.** Loops in the function stay
  on the calling thread, and so do the loops of functions it calls.
- **Reports.** If a call allocates, frees, grows an array, runs a
  collection, or makes a host call that may block or do IO (a file, a
  socket, `sleep_ms`, a lock), the program says so on stderr. It reports
  once per function and kind:

```text
coil: realtime fn `mix` allocated 6 objects, freed 6 objects, grew array storage in one call (reported once)
```

The first call of a function on a thread is never reported, so a buffer
made once on the first call and kept does not count. A report is advice: the
program keeps running.

`#[realtime]` takes no arguments. It goes on a function or a method, not on
a generator.

## Writing a realtime function

- Make buffers once, outside the function or in a `static`, and reuse them.
- Pass data in and out through `thread::Atomic`, `thread::SharedBuffer` or a
  `collections::ring::Ring` (coil-stdlib). These are shared by pointer and
  never lock.
- Keep IO, locks and `sleep_ms` out. Do them on another thread.

A C callback on a thread that Coil did not start, such as SDL's audio thread,
runs on a runtime of that thread's own with its own heap (see
[FFI callbacks](/docs/manual/tutorial/16-ffi#callbacks)). `#[realtime]` is
meant for exactly that callback.
