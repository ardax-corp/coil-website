---
slug: "thread/SharedBuffer/from"
title: "SharedBuffer::from"
description: "A buffer of values' elements."
module: "thread"
kind: "static method"
name: "from"
parent: "SharedBuffer"
signature: "pub static fn from(Vec<T> values) -> SharedBuffer<T>"
import: "use thread::{SharedBuffer};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/builtin_docs/thread.coil#L251"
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

- [`SharedBuffer`](/docs/reference/thread/SharedBuffer): A fixed number of `int`, `float` or `byte` elements that any number of threads read and write in place, made by `SharedBuffer::new` or `SharedBuffer::from`.
- [`SharedBuffer::new`](/docs/reference/thread/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::len`](/docs/reference/thread/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread/SharedBuffer/fill): Store `value` in every element.
- [`SharedBuffer::to_vec`](/docs/reference/thread/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
- [`SharedBuffer::copy_from`](/docs/reference/thread/SharedBuffer/copy_from): Store `src`'s elements from element `offset` on; panics when they do not fit.
