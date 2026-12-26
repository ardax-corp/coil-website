---
slug: "mem/raw/load64"
title: "load64"
description: "The word at addr. addr need not be aligned."
module: "mem::raw"
kind: "fn"
name: "load64"
signature: "fn load64(int addr) -> int"
import: "use mem::raw::{load64};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/mem/raw.coil#L33"
order: 3
---

The word at `addr`. `addr` need not be aligned.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |

## Returns

`int`

## See also

- [`load8`](/docs/reference/mem/raw/load8): The byte at `addr`, zero-extended.
- [`load16`](/docs/reference/mem/raw/load16): The two bytes at `addr` (native byte order), zero-extended.
- [`load32`](/docs/reference/mem/raw/load32): The four bytes at `addr` (native byte order), zero-extended.
- [`store8`](/docs/reference/mem/raw/store8): Store the low byte of `v` at `addr`.
- [`store16`](/docs/reference/mem/raw/store16): Store the low two bytes of `v` at `addr`.
- [`store32`](/docs/reference/mem/raw/store32): Store the low four bytes of `v` at `addr`.
- [`store64`](/docs/reference/mem/raw/store64): Store the word `v` at `addr`.
- [`cas64`](/docs/reference/mem/raw/cas64): If the word at `addr` is `expected`, replace it with `new`, atomically and sequentially consistent.
