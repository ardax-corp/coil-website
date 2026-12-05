---
slug: "thread/SharedBuffer/get"
title: "SharedBuffer::get"
description: "Element i; panics past the end."
module: "thread"
kind: "method"
name: "get"
parent: "SharedBuffer"
signature: "pub fn get(int i) -> T"
import: "use thread::{SharedBuffer};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/3e90ab2216c25b36da2c1bb000eb67fb4054824d/compiler/src/builtin_docs/thread.coil#L257"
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

- [`SharedBuffer`](/docs/reference/thread/SharedBuffer): A fixed number of `int`, `float` or `byte` elements that any number of threads read and write in place, made by `SharedBuffer::new` or `SharedBuffer::from`.
- [`SharedBuffer::new`](/docs/reference/thread/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread/SharedBuffer/len): The number of elements.
- [`SharedBuffer::set`](/docs/reference/thread/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread/SharedBuffer/fill): Store `value` in every element.
- [`SharedBuffer::to_vec`](/docs/reference/thread/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
- [`SharedBuffer::copy_from`](/docs/reference/thread/SharedBuffer/copy_from): Store `src`'s elements from element `offset` on; panics when they do not fit.
