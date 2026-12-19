---
slug: "mem/os/release"
title: "release"
description: "Give the pages of len mapped bytes at addr back to the OS but keep the range: it reads as zeros after."
module: "mem::os"
kind: "fn"
name: "release"
signature: "fn release(int addr, int len)"
import: "use mem::os::{release};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/mem/os.coil#L17"
order: 2
---

Give the pages of `len` mapped bytes at `addr` back to the OS but keep the range: it reads as zeros after.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |
| `len` | `int` |

## See also

- [`map`](/docs/reference/mem/os/map): `len` bytes of zeroed, readable and writable memory, aligned to the page size: its address, or `0` when there is none to be had.
- [`unmap`](/docs/reference/mem/os/unmap): Give back `len` bytes at `addr`, which `map` gave with that length.
- [`protect`](/docs/reference/mem/os/protect): Set the access of the mapped pages of `len` bytes at `addr` (page aligned): `0` none (a guard page), `1` read, `2` read and write.
- [`page_size`](/docs/reference/mem/os/page_size): The OS's page size in bytes.
