---
slug: "thread/Shared/get"
title: "Shared::get"
description: "The shared value, read-only."
module: "thread"
kind: "method"
name: "get"
parent: "Shared"
signature: "pub fn get() -> readonly T"
import: "use thread::{Shared};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/builtin_docs/thread.coil#L166"
order: 1
---

The shared value, read-only.

Called on a `Shared` value as `value.get(…)`.

## Returns

`readonly T`

## See also

- [`Shared`](/docs/reference/thread/Shared): One value that any number of threads read at once, in place, made by `Shared::new`.
- [`Shared::new`](/docs/reference/thread/Shared/new): Freeze `value` for every thread to read.
