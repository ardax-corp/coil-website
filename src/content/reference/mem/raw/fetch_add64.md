---
slug: "mem/raw/fetch_add64"
title: "fetch_add64"
description: "Add delta to the word at addr, wrapping, atomically and sequentially consistent. Returns the word before. addr must be a multiple of 8."
module: "mem::raw"
kind: "fn"
name: "fetch_add64"
signature: "fn fetch_add64(int addr, int delta) -> int"
import: "use mem::raw::{fetch_add64};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/mem/raw.coil#L62"
order: 9
---

Add `delta` to the word at `addr`, wrapping, atomically and sequentially consistent. Returns the word before. `addr` must be a multiple of 8.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |
| `delta` | `int` |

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
