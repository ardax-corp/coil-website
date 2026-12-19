---
slug: "mem/raw/layout"
title: "layout"
description: "The running runtime's value of layout entry which (common::memory_layout's indices: an object header's and a heap's byte offsets, their flags), -1 for no entry. A strategy's hooks read the layout through it, so code one build compiled reads the layout of the build that runs it; native code makes it a constant."
module: "mem::raw"
kind: "fn"
name: "layout"
signature: "fn layout(int which) -> int"
import: "use mem::raw::{layout};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/mem/raw.coil#L83"
order: 13
---

The running runtime's value of layout entry `which` (`common::memory_layout`'s indices: an object header's and a heap's byte offsets, their flags), `-1` for no entry. A strategy's hooks read the layout through it, so code one build compiled reads the layout of the build that runs it; native code makes it a constant.

## Parameters

| Name | Type |
|------|------|
| `which` | `int` |

## Returns

`int`

## See also

- [`load8`](/docs/reference/mem/raw/load8): The byte at `addr`, zero-extended.
- [`load16`](/docs/reference/mem/raw/load16): The two bytes at `addr` (native byte order), zero-extended.
- [`load32`](/docs/reference/mem/raw/load32): The four bytes at `addr` (native byte order), zero-extended.
- [`load64`](/docs/reference/mem/raw/load64): The word at `addr`.
- [`store8`](/docs/reference/mem/raw/store8): Store the low byte of `v` at `addr`.
- [`store16`](/docs/reference/mem/raw/store16): Store the low two bytes of `v` at `addr`.
- [`store32`](/docs/reference/mem/raw/store32): Store the low four bytes of `v` at `addr`.
- [`store64`](/docs/reference/mem/raw/store64): Store the word `v` at `addr`.
