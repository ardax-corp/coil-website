---
slug: "mem/raw/cas64"
title: "cas64"
description: "If the word at addr is expected, replace it with new, atomically and sequentially consistent. Returns the word that was there: equal to expected when the swap happened. addr must be a multiple of 8."
module: "mem::raw"
kind: "fn"
name: "cas64"
signature: "fn cas64(int addr, int expected, int new) -> int"
import: "use mem::raw::{cas64};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/mem/raw.coil#L58"
order: 8
---

If the word at `addr` is `expected`, replace it with `new`, atomically and sequentially consistent. Returns the word that was there: equal to `expected` when the swap happened. `addr` must be a multiple of 8.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |
| `expected` | `int` |
| `new` | `int` |

## Returns

`int`

## Examples

```text
use mem::raw::cas64;

let won = cas64(lock, 0, 1) == 0;
```

## See also

- [`load8`](/docs/reference/mem/raw/load8): The byte at `addr`, zero-extended.
- [`load16`](/docs/reference/mem/raw/load16): The two bytes at `addr` (native byte order), zero-extended.
- [`load32`](/docs/reference/mem/raw/load32): The four bytes at `addr` (native byte order), zero-extended.
- [`load64`](/docs/reference/mem/raw/load64): The word at `addr`.
- [`store8`](/docs/reference/mem/raw/store8): Store the low byte of `v` at `addr`.
- [`store16`](/docs/reference/mem/raw/store16): Store the low two bytes of `v` at `addr`.
- [`store32`](/docs/reference/mem/raw/store32): Store the low four bytes of `v` at `addr`.
- [`store64`](/docs/reference/mem/raw/store64): Store the word `v` at `addr`.
