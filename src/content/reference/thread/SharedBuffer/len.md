---
slug: "thread/SharedBuffer/len"
title: "SharedBuffer::len"
description: "The number of elements."
module: "thread"
kind: "method"
name: "len"
parent: "SharedBuffer"
signature: "pub fn len() -> int"
import: "use thread::{SharedBuffer};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/builtin_docs/thread.coil#L254"
order: 2
---

The number of elements.

Called on a `SharedBuffer` value as `value.len(…)`.

## Returns

`int`

## See also

- [`SharedBuffer`](/docs/reference/thread/SharedBuffer): A fixed number of `int`, `float` or `byte` elements that any number of threads read and write in place, made by `SharedBuffer::new` or `SharedBuffer::from`.
- [`SharedBuffer::new`](/docs/reference/thread/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::get`](/docs/reference/thread/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread/SharedBuffer/fill): Store `value` in every element.
- [`SharedBuffer::to_vec`](/docs/reference/thread/SharedBuffer/to_vec): A new `Vec` of the elements as they are now.
- [`SharedBuffer::copy_from`](/docs/reference/thread/SharedBuffer/copy_from): Store `src`'s elements from element `offset` on; panics when they do not fit.
