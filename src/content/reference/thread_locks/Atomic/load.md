---
slug: "thread_locks/Atomic/load"
title: "Atomic::load"
description: "The current value."
module: "thread_locks"
kind: "method"
name: "load"
parent: "Atomic"
signature: "pub fn load() -> int"
import: "use thread_locks::{Atomic};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/thread_locks.coil#L63"
order: 1
---

The current value.

Called on a `Atomic` value as `value.load(…)`.

## Returns

`int`

## See also

- [`Atomic`](/docs/reference/thread_locks/Atomic): An `int` that any number of threads read and write in place, with sequentially consistent ordering.
- [`Atomic::new`](/docs/reference/thread_locks/Atomic/new): A new cell holding `value`.
- [`Atomic::store`](/docs/reference/thread_locks/Atomic/store): Make `value` the current value.
- [`Atomic::add`](/docs/reference/thread_locks/Atomic/add): Add `delta` (wrapping on overflow) and return the value before.
- [`Atomic::swap`](/docs/reference/thread_locks/Atomic/swap): Make `value` the current value and return the value before.
- [`Atomic::compare_exchange`](/docs/reference/thread_locks/Atomic/compare_exchange): Store `new` if the current value is `expected`: `Ok(expected)` when it did, else `Err` with the value it found.
