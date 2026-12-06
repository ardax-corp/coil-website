---
slug: "thread/SharedBuffer/new"
title: "SharedBuffer::new"
description: "A buffer of n elements, each zero."
module: "thread"
kind: "static method"
name: "new"
parent: "SharedBuffer"
signature: "pub static fn new(int n) -> SharedBuffer<T>"
import: "use thread::{SharedBuffer};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/f12f64f8e623e065e1534846922c191a5991135f/compiler/src/builtin_docs/thread.coil#L248"
order: 0
---

A buffer of `n` elements, each zero.

## Parameters

| Name | Type |
|------|------|
| `n` | `int` |

## Returns

`SharedBuffer<T>`

## See also

- [`SharedBuffer`](/docs/reference/thread/SharedBuffer): A fixed number of `int`, `float` or `byte` elements that any number of threads read and write in place, made by `SharedBuffer::new` or `SharedBuffer::from`.
- [`SharedBuffer::from`](/docs/reference/thread/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread/SharedBuffer/fill): Store `value` in every element.
- [`SharedBuffer::to_vec`](/docs/reference/thread/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
- [`SharedBuffer::copy_from`](/docs/reference/thread/SharedBuffer/copy_from): Store `src`'s elements from element `offset` on; panics when they do not fit.
