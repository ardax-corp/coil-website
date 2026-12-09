---
slug: "thread_locks/SharedBuffer/from"
title: "SharedBuffer::from"
description: "A buffer of values' elements."
module: "thread_locks"
kind: "static method"
name: "from"
parent: "SharedBuffer"
signature: "pub static fn from(Vec<T> values) -> SharedBuffer<T>"
import: "use thread_locks::{SharedBuffer};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/thread_locks.coil#L159"
order: 1
---

A buffer of `values`' elements.

## Parameters

| Name | Type |
|------|------|
| `values` | `Vec<T>` |

## Returns

`SharedBuffer<T>`

## See also

- [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): A fixed number of `int`, `float`, `float32` or `byte` elements that any number of threads read and write in place.
- [`SharedBuffer::new`](/docs/reference/thread_locks/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::len`](/docs/reference/thread_locks/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread_locks/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread_locks/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread_locks/SharedBuffer/fill): Store `value` in every element.
- [`SharedBuffer::to_vec`](/docs/reference/thread_locks/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
- [`SharedBuffer::copy_from`](/docs/reference/thread_locks/SharedBuffer/copy_from): Store `src`'s elements from element `offset` on; panics when they do not fit.
