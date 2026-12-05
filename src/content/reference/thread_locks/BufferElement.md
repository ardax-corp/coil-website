---
slug: "thread_locks/BufferElement"
title: "BufferElement"
description: "An element type of a SharedBuffer: int, float or byte."
module: "thread_locks"
kind: "trait"
name: "BufferElement"
signature: "trait BufferElement<T>"
import: "use thread_locks::{BufferElement};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/3e90ab2216c25b36da2c1bb000eb67fb4054824d/compiler/src/prelude/thread_locks.coil#L94"
order: 2
---

An element type of a [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): [`int`](/docs/reference/types/int), [`float`](/docs/reference/types/float) or [`byte`](/docs/reference/types/byte).

## Associated functions

| Name | Description |
|------|-------------|
| [`element_kind`](/docs/reference/thread_locks/BufferElement/element_kind) | How the runtime stores it: `0` an [`int`](/docs/reference/types/int) word, `1` a [`float`](/docs/reference/types/float) word, `2` a byte. |

## See also

- [`thread_locks::SharedBuffer`](/docs/reference/thread_locks/SharedBuffer)
- [`int`](/docs/reference/types/int)
- [`float`](/docs/reference/types/float)
- [`byte`](/docs/reference/types/byte)
