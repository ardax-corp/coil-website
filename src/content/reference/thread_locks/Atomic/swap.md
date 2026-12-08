---
slug: "thread_locks/Atomic/swap"
title: "Atomic::swap"
description: "Make value the current value and return the value before."
module: "thread_locks"
kind: "method"
name: "swap"
parent: "Atomic"
signature: "pub fn swap(int value) -> int"
import: "use thread_locks::{Atomic};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/thread_locks.coil#L78"
order: 4
---

Make `value` the current value and return the value before.

Called on a `Atomic` value as `value.swap(…)`.

## Parameters

| Name | Type |
|------|------|
| `value` | `int` |

## Returns

`int`

## See also

- [`Atomic`](/docs/reference/thread_locks/Atomic): An `int` that any number of threads read and write in place, with sequentially consistent ordering.
- [`Atomic::new`](/docs/reference/thread_locks/Atomic/new): A new cell holding `value`.
- [`Atomic::load`](/docs/reference/thread_locks/Atomic/load): The current value.
- [`Atomic::store`](/docs/reference/thread_locks/Atomic/store): Make `value` the current value.
- [`Atomic::add`](/docs/reference/thread_locks/Atomic/add): Add `delta` (wrapping on overflow) and return the value before.
- [`Atomic::compare_exchange`](/docs/reference/thread_locks/Atomic/compare_exchange): Store `new` if the current value is `expected`: `Ok(expected)` when it did, else `Err` with the value it found.
