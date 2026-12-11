---
slug: "thread_locks/SharedBuffer"
title: "SharedBuffer"
description: "A fixed number of int, float, float32 or byte elements that any number of threads read and write in place."
module: "thread_locks"
kind: "class"
name: "SharedBuffer"
signature: "readonly class SharedBuffer<T>"
import: "use thread_locks::{SharedBuffer};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/thread_locks.coil#L142"
order: 3
---

A fixed number of [`int`](/docs/reference/types/int), [`float`](/docs/reference/types/float), `float32` or [`byte`](/docs/reference/types/byte) elements that any number of threads read and write in place.

The handle crosses `spawn` (as an argument or a `use` capture) and
channels as one word, and every thread sees the same elements, so
workers can each fill their own part of one buffer and the spawner reads
the results after `join`, with no copy. Each read and write of an
element is atomic but unordered: two threads writing one element at
once leave one of the two values, and a reader sees an old or a new
value, never a mix. Use `join` or an [`Atomic`](/docs/reference/thread_locks/Atomic) to order the threads.
An index out of range panics.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/docs/reference/thread_locks/SharedBuffer/new) | A buffer of `n` elements, each zero. |
| [`from`](/docs/reference/thread_locks/SharedBuffer/from) | A buffer of `values`' elements. |

## Methods

| Name | Description |
|------|-------------|
| [`len`](/docs/reference/thread_locks/SharedBuffer/len) | The number of elements. |
| [`get`](/docs/reference/thread_locks/SharedBuffer/get) | Element `i`; panics past the end. |
| [`set`](/docs/reference/thread_locks/SharedBuffer/set) | Store `value` at element `i`; panics past the end. |
| [`fill`](/docs/reference/thread_locks/SharedBuffer/fill) | Store `value` in every element. |
| [`to_vec`](/docs/reference/thread_locks/SharedBuffer/to_vec) | A new [`Vec`](/docs/reference/prelude/Vec) of the elements as they are now. |
| [`copy_from`](/docs/reference/thread_locks/SharedBuffer/copy_from) | Store `src`'s elements from element `offset` on; panics when they do not fit. |

## Invariants

Checked according to `--contracts` (see [Contracts](/docs/language/contracts)).

```coil
invariant self.size >= 0
```

## See also

- [`int`](/docs/reference/types/int)
- [`float`](/docs/reference/types/float)
- [`byte`](/docs/reference/types/byte)
- [`thread_locks::Atomic`](/docs/reference/thread_locks/Atomic)
- [`Shared`](/docs/reference/thread_locks/Shared): One value that any number of threads read at once, in place.
