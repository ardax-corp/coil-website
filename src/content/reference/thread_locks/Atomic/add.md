---
slug: "thread_locks/Atomic/add"
title: "Atomic::add"
description: "Add delta (wrapping on overflow) and return the value before."
module: "thread_locks"
kind: "method"
name: "add"
parent: "Atomic"
signature: "pub fn add(int delta) -> int"
import: "use thread_locks::{Atomic};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/thread_locks.coil#L73"
order: 3
---

Add `delta` (wrapping on overflow) and return the value before.

Called on a `Atomic` value as `value.add(…)`.

## Parameters

| Name | Type |
|------|------|
| `delta` | `int` |

## Returns

`int`

## See also

- [`Atomic`](/docs/reference/thread_locks/Atomic): An `int` that any number of threads read and write in place, with sequentially consistent ordering.
- [`Atomic::new`](/docs/reference/thread_locks/Atomic/new): A new cell holding `value`.
- [`Atomic::load`](/docs/reference/thread_locks/Atomic/load): The current value.
- [`Atomic::store`](/docs/reference/thread_locks/Atomic/store): Make `value` the current value.
- [`Atomic::swap`](/docs/reference/thread_locks/Atomic/swap): Make `value` the current value and return the value before.
- [`Atomic::compare_exchange`](/docs/reference/thread_locks/Atomic/compare_exchange): Store `new` if the current value is `expected`: `Ok(expected)` when it did, else `Err` with the value it found.
