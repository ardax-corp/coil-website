---
slug: "thread_locks/BufferElement"
title: "BufferElement"
description: "An element type of a SharedBuffer: int, float, float32 or byte."
module: "thread_locks"
kind: "trait"
name: "BufferElement"
signature: "trait BufferElement<T>"
import: "use thread_locks::{BufferElement};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/thread_locks.coil#L95"
order: 2
---

An element type of a [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): [`int`](/docs/reference/types/int), [`float`](/docs/reference/types/float), `float32` or [`byte`](/docs/reference/types/byte).

## Associated functions

| Name | Description |
|------|-------------|
| [`element_kind`](/docs/reference/thread_locks/BufferElement/element_kind) | How the runtime stores it: `0` an [`int`](/docs/reference/types/int) word, `1` a [`float`](/docs/reference/types/float) word, `2` a byte, `3` a `float32` in four bytes. |

## See also

- [`thread_locks::SharedBuffer`](/docs/reference/thread_locks/SharedBuffer)
- [`int`](/docs/reference/types/int)
- [`float`](/docs/reference/types/float)
- [`byte`](/docs/reference/types/byte)
