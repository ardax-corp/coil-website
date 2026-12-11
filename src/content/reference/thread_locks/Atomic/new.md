---
slug: "thread_locks/Atomic/new"
title: "Atomic::new"
description: "A new cell holding value."
module: "thread_locks"
kind: "static method"
name: "new"
parent: "Atomic"
signature: "pub static fn new(int value) -> Atomic"
import: "use thread_locks::{Atomic};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/thread_locks.coil#L58"
order: 0
---

A new cell holding `value`.

## Parameters

| Name | Type |
|------|------|
| `value` | `int` |

## Returns

`Atomic`

## See also

- [`Atomic`](/docs/reference/thread_locks/Atomic): An `int` that any number of threads read and write in place, with sequentially consistent ordering.
- [`Atomic::load`](/docs/reference/thread_locks/Atomic/load): The current value.
- [`Atomic::store`](/docs/reference/thread_locks/Atomic/store): Make `value` the current value.
- [`Atomic::add`](/docs/reference/thread_locks/Atomic/add): Add `delta` (wrapping on overflow) and return the value before.
- [`Atomic::swap`](/docs/reference/thread_locks/Atomic/swap): Make `value` the current value and return the value before.
- [`Atomic::compare_exchange`](/docs/reference/thread_locks/Atomic/compare_exchange): Store `new` if the current value is `expected`: `Ok(expected)` when it did, else `Err` with the value it found.
