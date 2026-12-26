---
slug: "mem/raw/copy"
title: "copy"
description: "Copy n bytes from src to dst. The ranges may overlap; n <= 0 copies nothing."
module: "mem::raw"
kind: "fn"
name: "copy"
signature: "fn copy(int dst, int src, int n)"
import: "use mem::raw::{copy};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/mem/raw.coil#L66"
order: 10
---

Copy `n` bytes from `src` to `dst`. The ranges may overlap; `n <= 0` copies nothing.

## Parameters

| Name | Type |
|------|------|
| `dst` | `int` |
| `src` | `int` |
| `n` | `int` |

## See also

- [`load8`](/docs/reference/mem/raw/load8): The byte at `addr`, zero-extended.
- [`load16`](/docs/reference/mem/raw/load16): The two bytes at `addr` (native byte order), zero-extended.
- [`load32`](/docs/reference/mem/raw/load32): The four bytes at `addr` (native byte order), zero-extended.
- [`load64`](/docs/reference/mem/raw/load64): The word at `addr`.
- [`store8`](/docs/reference/mem/raw/store8): Store the low byte of `v` at `addr`.
- [`store16`](/docs/reference/mem/raw/store16): Store the low two bytes of `v` at `addr`.
- [`store32`](/docs/reference/mem/raw/store32): Store the low four bytes of `v` at `addr`.
- [`store64`](/docs/reference/mem/raw/store64): Store the word `v` at `addr`.
