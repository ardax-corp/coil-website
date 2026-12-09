---
slug: "thread_locks/BufferElement/element_kind"
title: "BufferElement::element_kind"
description: "How the runtime stores it: 0 an int word, 1 a float word, 2 a byte, 3 a float32 in four bytes."
module: "thread_locks"
kind: "static method"
name: "element_kind"
parent: "BufferElement"
signature: "static fn element_kind() -> int"
import: "use thread_locks::{BufferElement};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/thread_locks.coil#L98"
order: 0
---

How the runtime stores it: `0` an [`int`](/docs/reference/types/int) word, `1` a [`float`](/docs/reference/types/float) word, `2` a byte, `3` a `float32` in four bytes.

## Returns

`int`

## See also

- [`int`](/docs/reference/types/int)
- [`float`](/docs/reference/types/float)
- [`BufferElement`](/docs/reference/thread_locks/BufferElement): An element type of a `SharedBuffer`: `int`, `float`, `float32` or `byte`.
