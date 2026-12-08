---
slug: "thread_locks/Atomic"
title: "Atomic"
description: "An int that any number of threads read and write in place, with sequentially consistent ordering."
module: "thread_locks"
kind: "class"
name: "Atomic"
signature: "readonly class Atomic"
import: "use thread_locks::{Atomic};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/thread_locks.coil#L52"
order: 1
---

An [`int`](/docs/reference/types/int) that any number of threads read and write in place, with sequentially consistent ordering.

The handle crosses `spawn` (as an argument or a `use` capture) and
channels as one word, and every thread sees the same cell. Use it for
counters, flags and a work index that several threads share.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/docs/reference/thread_locks/Atomic/new) | A new cell holding `value`. |

## Methods

| Name | Description |
|------|-------------|
| [`load`](/docs/reference/thread_locks/Atomic/load) | The current value. |
| [`store`](/docs/reference/thread_locks/Atomic/store) | Make `value` the current value. |
| [`add`](/docs/reference/thread_locks/Atomic/add) | Add `delta` (wrapping on overflow) and return the value before. |
| [`swap`](/docs/reference/thread_locks/Atomic/swap) | Make `value` the current value and return the value before. |
| [`compare_exchange`](/docs/reference/thread_locks/Atomic/compare_exchange) | Store `new` if the current value is `expected`: `Ok(expected)` when it did, else `Err` with the value it found. |

## See also

- [`int`](/docs/reference/types/int)
- [`Shared`](/docs/reference/thread_locks/Shared): One value that any number of threads read at once, in place.
- [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): A fixed number of `int`, `float`, `float32` or `byte` elements that any number of threads read and write in place.
