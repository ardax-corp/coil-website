---
slug: "thread_locks/Shared"
title: "Shared"
description: "One value that any number of threads read at once, in place."
module: "thread_locks"
kind: "class"
name: "Shared"
signature: "readonly class Shared<T: Sync>"
import: "use thread_locks::{Shared};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/thread_locks.coil#L30"
order: 0
---

One value that any number of threads read at once, in place.

[`Shared::new`](/docs/reference/thread_locks/Shared/new) copies the value once into memory every thread can read,
and the handle crosses `spawn` and channels as one word: no thread
copies the value again. `T` must be `Sync`. The value is read-only from
then on; [`get`](/docs/reference/thread_locks/Shared/get) gives it as `readonly T`, and a copy you change is your
own. A shared value lives until the program ends.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/docs/reference/thread_locks/Shared/new) | Freeze `value` for every thread to read. |

## Methods

| Name | Description |
|------|-------------|
| [`get`](/docs/reference/thread_locks/Shared/get) | The shared value. |

## See also

- [`Shared::new`](/docs/reference/thread_locks/Shared/new)
- [`Shared::get`](/docs/reference/thread_locks/Shared/get)
- [`Atomic`](/docs/reference/thread_locks/Atomic): An `int` that any number of threads read and write in place, with sequentially consistent ordering.
- [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): A fixed number of `int`, `float`, `float32` or `byte` elements that any number of threads read and write in place.
