---
slug: "thread/Atomic/load"
title: "Atomic::load"
description: "The current value."
module: "thread"
kind: "method"
name: "load"
parent: "Atomic"
signature: "pub fn load() -> int"
import: "use thread::{Atomic};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/builtin_docs/thread.coil#L201"
order: 1
---

The current value.

Called on a `Atomic` value as `value.load(…)`.

## Returns

`int`

## See also

- [`Atomic`](/docs/reference/thread/Atomic): An `int` that any number of threads read and write in place, made by `Atomic::new`.
- [`Atomic::new`](/docs/reference/thread/Atomic/new): A new cell holding `value`.
- [`Atomic::store`](/docs/reference/thread/Atomic/store): Make `value` the current value.
- [`Atomic::add`](/docs/reference/thread/Atomic/add): Add `delta` (wrapping on overflow) and return the value before.
- [`Atomic::swap`](/docs/reference/thread/Atomic/swap): Make `value` the current value and return the value before.
- [`Atomic::compare_exchange`](/docs/reference/thread/Atomic/compare_exchange): Store `new` if the current value is `expected`: `Ok(expected)` when it did, else `Err` with the value it found.
