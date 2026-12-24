---
slug: "mem/raw/shares"
title: "shares"
description: "Whether an object of one heap may be named from another's: the program starts threads. Native code makes it a constant of the program, so a hook's test of it folds away."
module: "mem::raw"
kind: "fn"
name: "shares"
signature: "fn shares() -> bool"
import: "use mem::raw::{shares};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/mem/raw.coil#L76"
order: 12
---

Whether an object of one heap may be named from another's: the program starts threads. Native code makes it a constant of the program, so a hook's test of it folds away.

## Returns

`bool`

## See also

- [`load8`](/docs/reference/mem/raw/load8): The byte at `addr`, zero-extended.
- [`load16`](/docs/reference/mem/raw/load16): The two bytes at `addr` (native byte order), zero-extended.
- [`load32`](/docs/reference/mem/raw/load32): The four bytes at `addr` (native byte order), zero-extended.
- [`load64`](/docs/reference/mem/raw/load64): The word at `addr`.
- [`store8`](/docs/reference/mem/raw/store8): Store the low byte of `v` at `addr`.
- [`store16`](/docs/reference/mem/raw/store16): Store the low two bytes of `v` at `addr`.
- [`store32`](/docs/reference/mem/raw/store32): Store the low four bytes of `v` at `addr`.
- [`store64`](/docs/reference/mem/raw/store64): Store the word `v` at `addr`.
