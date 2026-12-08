---
slug: "thread/Atomic"
title: "Atomic"
description: "An int that any number of threads read and write in place, made by Atomic::new."
module: "thread"
kind: "class"
name: "Atomic"
signature: "class Atomic"
import: "use thread::{Atomic};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/builtin_docs/thread.coil#L194"
order: 6
---

An [`int`](/docs/reference/types/int) that any number of threads read and write in place, made by [`Atomic::new`](/docs/reference/thread/Atomic/new).

Every operation is atomic and sequentially consistent. The handle
crosses [`spawn`](/docs/reference/thread/spawn) (as an argument or a `use` capture) and channels as one
word, and every thread sees the same cell: use it for counters, flags
and a work index shared by several threads. `Atomic` is `Send` and
`Sync`.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/docs/reference/thread/Atomic/new) | A new cell holding `value`. |

## Methods

| Name | Description |
|------|-------------|
| [`load`](/docs/reference/thread/Atomic/load) | The current value. |
| [`store`](/docs/reference/thread/Atomic/store) | Make `value` the current value. |
| [`add`](/docs/reference/thread/Atomic/add) | Add `delta` (wrapping on overflow) and return the value before. |
| [`swap`](/docs/reference/thread/Atomic/swap) | Make `value` the current value and return the value before. |
| [`compare_exchange`](/docs/reference/thread/Atomic/compare_exchange) | Store `new` if the current value is `expected`: `Ok(expected)` when it did, else `Err` with the value it found. |

## Examples

```coil
use thread::{spawn, join, Atomic};
use tests::assert;
let hits = Atomic::new(0);
let t = match spawn(fn (int n) use (hits) => hits.add(n), 5) {
    Result::Ok(t) => t,
    Result::Err(_) => panic "spawn failed",
};
let _ = join(t);
let _ = hits.add(1);
assert!(hits.load() == 6);
assert!(hits.compare_exchange(6, 10) == Ok(6));
assert!(hits.compare_exchange(6, 11) == Err(10));
```

## See also

- [`int`](/docs/reference/types/int)
- [`Atomic::new`](/docs/reference/thread/Atomic/new)
- [`thread::spawn`](/docs/reference/thread/spawn)
- [`Thread`](/docs/reference/thread/Thread): A handle to a function running on another OS thread, from `spawn`.
- [`Sender`](/docs/reference/thread/Sender): The sending half of a channel made by `channel`.
- [`Receiver`](/docs/reference/thread/Receiver): The receiving half of a channel made by `channel`.
- [`Mutex`](/docs/reference/thread/Mutex): A mutual-exclusion lock that owns a value, made by `mutex`.
- [`RwLock`](/docs/reference/thread/RwLock): A readers-writer lock that owns a value, made by `rwlock`.
