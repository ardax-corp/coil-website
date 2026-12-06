---
slug: "thread_locks/BufferElement/element_kind"
title: "BufferElement::element_kind"
description: "How the runtime stores it: 0 an int word, 1 a float word, 2 a byte."
module: "thread_locks"
kind: "static method"
name: "element_kind"
parent: "BufferElement"
signature: "static fn element_kind() -> int"
import: "use thread_locks::{BufferElement};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/f12f64f8e623e065e1534846922c191a5991135f/compiler/src/prelude/thread_locks.coil#L97"
order: 0
---

How the runtime stores it: `0` an [`int`](/docs/reference/types/int) word, `1` a [`float`](/docs/reference/types/float) word, `2` a byte.

## Returns

`int`

## See also

- [`int`](/docs/reference/types/int)
- [`float`](/docs/reference/types/float)
- [`BufferElement`](/docs/reference/thread_locks/BufferElement): An element type of a `SharedBuffer`: `int`, `float` or `byte`.
