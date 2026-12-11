---
slug: "thread/Shared/new"
title: "Shared::new"
description: "Freeze value for every thread to read. T must be Sync."
module: "thread"
kind: "static method"
name: "new"
parent: "Shared"
signature: "pub static fn new(T value) -> Shared<T>"
import: "use thread::{Shared};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/builtin_docs/thread.coil#L163"
order: 0
---

Freeze `value` for every thread to read. `T` must be `Sync`.

## Parameters

| Name | Type |
|------|------|
| `value` | `T` |

## Returns

`Shared<T>`

## See also

- [`Shared`](/docs/reference/thread/Shared): One value that any number of threads read at once, in place, made by `Shared::new`.
- [`Shared::get`](/docs/reference/thread/Shared/get): The shared value, read-only.
