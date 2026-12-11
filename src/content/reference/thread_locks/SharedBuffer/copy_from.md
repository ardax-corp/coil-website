---
slug: "thread_locks/SharedBuffer/copy_from"
title: "SharedBuffer::copy_from"
description: "Store src's elements from element offset on; panics when they do not fit."
module: "thread_locks"
kind: "method"
name: "copy_from"
parent: "SharedBuffer"
signature: "pub fn copy_from(Vec<T> src, int offset)"
import: "use thread_locks::{SharedBuffer};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/thread_locks.coil#L199"
order: 7
---

Store `src`'s elements from element `offset` on; panics when they do not fit.

Called on a `SharedBuffer` value as `value.copy_from(…)`.

## Parameters

| Name | Type |
|------|------|
| `src` | `Vec<T>` |
| `offset` | `int` |

## See also

- [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): A fixed number of `int`, `float`, `float32` or `byte` elements that any number of threads read and write in place.
- [`SharedBuffer::new`](/docs/reference/thread_locks/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread_locks/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread_locks/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread_locks/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread_locks/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread_locks/SharedBuffer/fill): Store `value` in every element.
- [`SharedBuffer::to_vec`](/docs/reference/thread_locks/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
