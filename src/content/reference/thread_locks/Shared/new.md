---
slug: "thread_locks/Shared/new"
title: "Shared::new"
description: "Freeze value for every thread to read."
module: "thread_locks"
kind: "static method"
name: "new"
parent: "Shared"
signature: "pub static fn new(T value) -> Shared<T>"
import: "use thread_locks::{Shared};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/thread_locks.coil#L36"
order: 0
---

Freeze `value` for every thread to read.

## Parameters

| Name | Type |
|------|------|
| `value` | `T` |

## Returns

`Shared<T>`

## See also

- [`Shared`](/docs/reference/thread_locks/Shared): One value that any number of threads read at once, in place.
- [`Shared::get`](/docs/reference/thread_locks/Shared/get): The shared value.
