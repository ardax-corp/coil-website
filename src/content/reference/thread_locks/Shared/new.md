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
source: "https://github.com/ardax-corp/coil-lang/blob/f12f64f8e623e065e1534846922c191a5991135f/compiler/src/prelude/thread_locks.coil#L36"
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
