---
slug: "thread_locks/SharedBuffer/get"
title: "SharedBuffer::get"
description: "Element i; panics past the end."
module: "thread_locks"
kind: "method"
name: "get"
parent: "SharedBuffer"
signature: "pub fn get(int i) -> T"
import: "use thread_locks::{SharedBuffer};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/thread_locks.coil#L172"
order: 3
---

Element `i`; panics past the end.

Called on a `SharedBuffer` value as `value.get(…)`.

## Parameters

| Name | Type |
|------|------|
| `i` | `int` |

## Returns

`T`

## See also

- [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): A fixed number of `int`, `float`, `float32` or `byte` elements that any number of threads read and write in place.
- [`SharedBuffer::new`](/docs/reference/thread_locks/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread_locks/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread_locks/SharedBuffer/len): The number of elements.
- [`SharedBuffer::set`](/docs/reference/thread_locks/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread_locks/SharedBuffer/fill): Store `value` in every element.
- [`SharedBuffer::to_vec`](/docs/reference/thread_locks/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
- [`SharedBuffer::copy_from`](/docs/reference/thread_locks/SharedBuffer/copy_from): Store `src`'s elements from element `offset` on; panics when they do not fit.
