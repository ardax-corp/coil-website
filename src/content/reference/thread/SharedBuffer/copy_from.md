---
slug: "thread/SharedBuffer/copy_from"
title: "SharedBuffer::copy_from"
description: "Store src's elements from element offset on; panics when they do not fit."
module: "thread"
kind: "method"
name: "copy_from"
parent: "SharedBuffer"
signature: "pub fn copy_from(Vec<T> src, int offset)"
import: "use thread::{SharedBuffer};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/builtin_docs/thread.coil#L270"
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

- [`SharedBuffer`](/docs/reference/thread/SharedBuffer): A fixed number of `int`, `float` or `byte` elements that any number of threads read and write in place, made by `SharedBuffer::new` or `SharedBuffer::from`.
- [`SharedBuffer::new`](/docs/reference/thread/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread/SharedBuffer/fill): Store `value` in every element.
- [`SharedBuffer::to_vec`](/docs/reference/thread/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
