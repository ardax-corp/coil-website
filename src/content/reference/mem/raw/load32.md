---
slug: "mem/raw/load32"
title: "load32"
description: "The four bytes at addr (native byte order), zero-extended. addr need not be aligned."
module: "mem::raw"
kind: "fn"
name: "load32"
signature: "fn load32(int addr) -> int"
import: "use mem::raw::{load32};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/mem/raw.coil#L30"
order: 2
---

The four bytes at `addr` (native byte order), zero-extended. `addr` need not be aligned.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |

## Returns

`int`

## See also

- [`load8`](/docs/reference/mem/raw/load8): The byte at `addr`, zero-extended.
- [`load16`](/docs/reference/mem/raw/load16): The two bytes at `addr` (native byte order), zero-extended.
- [`load64`](/docs/reference/mem/raw/load64): The word at `addr`.
- [`store8`](/docs/reference/mem/raw/store8): Store the low byte of `v` at `addr`.
- [`store16`](/docs/reference/mem/raw/store16): Store the low two bytes of `v` at `addr`.
- [`store32`](/docs/reference/mem/raw/store32): Store the low four bytes of `v` at `addr`.
- [`store64`](/docs/reference/mem/raw/store64): Store the word `v` at `addr`.
- [`cas64`](/docs/reference/mem/raw/cas64): If the word at `addr` is `expected`, replace it with `new`, atomically and sequentially consistent.
