---
slug: "thread_locks/Shared/get"
title: "Shared::get"
description: "The shared value."
module: "thread_locks"
kind: "method"
name: "get"
parent: "Shared"
signature: "pub fn get() -> readonly T"
import: "use thread_locks::{Shared};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/thread_locks.coil#L41"
order: 1
---

The shared value.

Called on a `Shared` value as `value.get(…)`.

## Returns

`readonly T`

## See also

- [`Shared`](/docs/reference/thread_locks/Shared): One value that any number of threads read at once, in place.
- [`Shared::new`](/docs/reference/thread_locks/Shared/new): Freeze `value` for every thread to read.
