---
slug: "thread/SharedBuffer/fill"
title: "SharedBuffer::fill"
description: "Store value in every element."
module: "thread"
kind: "method"
name: "fill"
parent: "SharedBuffer"
signature: "pub fn fill(T value)"
import: "use thread::{SharedBuffer};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/3e90ab2216c25b36da2c1bb000eb67fb4054824d/compiler/src/builtin_docs/thread.coil#L263"
order: 5
---

Store `value` in every element.

Called on a `SharedBuffer` value as `value.fill(…)`.

## Parameters

| Name | Type |
|------|------|
| `value` | `T` |

## See also

- [`SharedBuffer`](/docs/reference/thread/SharedBuffer): A fixed number of `int`, `float` or `byte` elements that any number of threads read and write in place, made by `SharedBuffer::new` or `SharedBuffer::from`.
- [`SharedBuffer::new`](/docs/reference/thread/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::to_vec`](/docs/reference/thread/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
- [`SharedBuffer::copy_from`](/docs/reference/thread/SharedBuffer/copy_from): Store `src`'s elements from element `offset` on; panics when they do not fit.
