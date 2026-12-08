---
slug: "thread_locks/SharedBuffer/fill"
title: "SharedBuffer::fill"
description: "Store value in every element."
module: "thread_locks"
kind: "method"
name: "fill"
parent: "SharedBuffer"
signature: "pub fn fill(T value)"
import: "use thread_locks::{SharedBuffer};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/thread_locks.coil#L188"
order: 5
---

Store `value` in every element.

Called on a `SharedBuffer` value as `value.fill(…)`.

## Parameters

| Name | Type |
|------|------|
| `value` | `T` |

## See also

- [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): A fixed number of `int`, `float`, `float32` or `byte` elements that any number of threads read and write in place.
- [`SharedBuffer::new`](/docs/reference/thread_locks/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread_locks/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread_locks/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread_locks/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread_locks/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::to_vec`](/docs/reference/thread_locks/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
- [`SharedBuffer::copy_from`](/docs/reference/thread_locks/SharedBuffer/copy_from): Store `src`'s elements from element `offset` on; panics when they do not fit.
