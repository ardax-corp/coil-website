---
slug: "mem/raw/store32"
title: "store32"
description: "Store the low four bytes of v at addr."
module: "mem::raw"
kind: "fn"
name: "store32"
signature: "fn store32(int addr, int v)"
import: "use mem::raw::{store32};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/mem/raw.coil#L42"
order: 6
---

Store the low four bytes of `v` at `addr`.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |
| `v` | `int` |

## See also

- [`load8`](/docs/reference/mem/raw/load8): The byte at `addr`, zero-extended.
- [`load16`](/docs/reference/mem/raw/load16): The two bytes at `addr` (native byte order), zero-extended.
- [`load32`](/docs/reference/mem/raw/load32): The four bytes at `addr` (native byte order), zero-extended.
- [`load64`](/docs/reference/mem/raw/load64): The word at `addr`.
- [`store8`](/docs/reference/mem/raw/store8): Store the low byte of `v` at `addr`.
- [`store16`](/docs/reference/mem/raw/store16): Store the low two bytes of `v` at `addr`.
- [`store64`](/docs/reference/mem/raw/store64): Store the word `v` at `addr`.
- [`cas64`](/docs/reference/mem/raw/cas64): If the word at `addr` is `expected`, replace it with `new`, atomically and sequentially consistent.
