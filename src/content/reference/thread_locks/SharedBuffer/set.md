---
slug: "thread_locks/SharedBuffer/set"
title: "SharedBuffer::set"
description: "Store value at element i; panics past the end."
module: "thread_locks"
kind: "method"
name: "set"
parent: "SharedBuffer"
signature: "pub fn set(int i, T value)"
import: "use thread_locks::{SharedBuffer};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/thread_locks.coil#L180"
order: 4
---

Store `value` at element `i`; panics past the end.

Called on a `SharedBuffer` value as `value.set(…)`.

## Parameters

| Name | Type |
|------|------|
| `i` | `int` |
| `value` | `T` |

## See also

- [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): A fixed number of `int`, `float`, `float32` or `byte` elements that any number of threads read and write in place.
- [`SharedBuffer::new`](/docs/reference/thread_locks/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread_locks/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread_locks/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread_locks/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread_locks/SharedBuffer/fill): Store `value` in every element.
- [`SharedBuffer::to_vec`](/docs/reference/thread_locks/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
- [`SharedBuffer::copy_from`](/docs/reference/thread_locks/SharedBuffer/copy_from): Store `src`'s elements from element `offset` on; panics when they do not fit.
