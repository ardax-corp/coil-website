---
slug: "thread/SharedBuffer/to_vec"
title: "SharedBuffer::to_vec"
description: "A new Vec of the elements as they are now."
module: "thread"
kind: "method"
name: "to_vec"
parent: "SharedBuffer"
signature: "pub fn to_vec() -> Vec<T>"
import: "use thread::{SharedBuffer};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/builtin_docs/thread.coil#L266"
order: 6
---

A new [`Vec`](/docs/reference/prelude/Vec) of the elements as they are now.

Called on a `SharedBuffer` value as `value.to_vec(…)`.

## Returns

`Vec<T>`

## See also

- [`Vec`](/docs/reference/prelude/Vec)
- [`SharedBuffer`](/docs/reference/thread/SharedBuffer): A fixed number of `int`, `float` or `byte` elements that any number of threads read and write in place, made by `SharedBuffer::new` or `SharedBuffer::from`.
- [`SharedBuffer::new`](/docs/reference/thread/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread/SharedBuffer/fill): Store `value` in every element.
