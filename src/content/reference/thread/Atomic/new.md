---
slug: "thread/Atomic/new"
title: "Atomic::new"
description: "A new cell holding value."
module: "thread"
kind: "static method"
name: "new"
parent: "Atomic"
signature: "pub static fn new(int value) -> Atomic"
import: "use thread::{Atomic};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/3e90ab2216c25b36da2c1bb000eb67fb4054824d/compiler/src/builtin_docs/thread.coil#L198"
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

- [`Atomic`](/docs/reference/thread/Atomic): An `int` that any number of threads read and write in place, made by `Atomic::new`.
- [`Atomic::load`](/docs/reference/thread/Atomic/load): The current value.
- [`Atomic::store`](/docs/reference/thread/Atomic/store): Make `value` the current value.
- [`Atomic::add`](/docs/reference/thread/Atomic/add): Add `delta` (wrapping on overflow) and return the value before.
- [`Atomic::swap`](/docs/reference/thread/Atomic/swap): Make `value` the current value and return the value before.
- [`Atomic::compare_exchange`](/docs/reference/thread/Atomic/compare_exchange): Store `new` if the current value is `expected`: `Ok(expected)` when it did, else `Err` with the value it found.
