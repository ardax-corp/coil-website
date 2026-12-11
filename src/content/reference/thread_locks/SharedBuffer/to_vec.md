---
slug: "thread_locks/SharedBuffer/to_vec"
title: "SharedBuffer::to_vec"
description: "A new Vec of the elements as they are now."
module: "thread_locks"
kind: "method"
name: "to_vec"
parent: "SharedBuffer"
signature: "pub fn to_vec() -> Vec<T>"
import: "use thread_locks::{SharedBuffer};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/thread_locks.coil#L193"
order: 6
---

A new [`Vec`](/docs/reference/prelude/Vec) of the elements as they are now.

Called on a `SharedBuffer` value as `value.to_vec(…)`.

## Returns

`Vec<T>`

## See also

- [`Vec`](/docs/reference/prelude/Vec)
- [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): A fixed number of `int`, `float`, `float32` or `byte` elements that any number of threads read and write in place.
- [`SharedBuffer::new`](/docs/reference/thread_locks/SharedBuffer/new): A buffer of `n` elements, each zero.
- [`SharedBuffer::from`](/docs/reference/thread_locks/SharedBuffer/from): A buffer of `values`' elements.
- [`SharedBuffer::len`](/docs/reference/thread_locks/SharedBuffer/len): The number of elements.
- [`SharedBuffer::get`](/docs/reference/thread_locks/SharedBuffer/get): Element `i`; panics past the end.
- [`SharedBuffer::set`](/docs/reference/thread_locks/SharedBuffer/set): Store `value` at element `i`; panics past the end.
- [`SharedBuffer::fill`](/docs/reference/thread_locks/SharedBuffer/fill): Store `value` in every element.
