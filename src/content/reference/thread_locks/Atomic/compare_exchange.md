---
slug: "thread_locks/Atomic/compare_exchange"
title: "Atomic::compare_exchange"
description: "Store new if the current value is expected: Ok(expected) when it did, else Err with the value it found."
module: "thread_locks"
kind: "method"
name: "compare_exchange"
parent: "Atomic"
signature: "pub fn compare_exchange(int expected, int new) -> Result<int, int>"
import: "use thread_locks::{Atomic};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/thread_locks.coil#L84"
order: 5
---

Store `new` if the current value is `expected`: `Ok(expected)` when it did, else `Err` with the value it found.

Called on a `Atomic` value as `value.compare_exchange(…)`.

## Parameters

| Name | Type |
|------|------|
| `expected` | `int` |
| `new` | `int` |

## Returns

`Result<int, int>`

## See also

- [`Atomic`](/docs/reference/thread_locks/Atomic): An `int` that any number of threads read and write in place, with sequentially consistent ordering.
- [`Atomic::new`](/docs/reference/thread_locks/Atomic/new): A new cell holding `value`.
- [`Atomic::load`](/docs/reference/thread_locks/Atomic/load): The current value.
- [`Atomic::store`](/docs/reference/thread_locks/Atomic/store): Make `value` the current value.
- [`Atomic::add`](/docs/reference/thread_locks/Atomic/add): Add `delta` (wrapping on overflow) and return the value before.
- [`Atomic::swap`](/docs/reference/thread_locks/Atomic/swap): Make `value` the current value and return the value before.
