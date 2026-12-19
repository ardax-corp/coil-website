---
slug: "mem/raw/heap"
title: "heap"
description: "The address of the heap running the call, 0 where none runs Coil code. A memory strategy's hooks read the heap's span and state through it (docs/internals/memory-strategy.md, step 3)."
module: "mem::raw"
kind: "fn"
name: "heap"
signature: "fn heap() -> int"
import: "use mem::raw::{heap};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/mem/raw.coil#L71"
order: 11
---

The address of the heap running the call, `0` where none runs Coil code. A memory strategy's hooks read the heap's span and state through it (docs/internals/memory-strategy.md, step 3).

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
