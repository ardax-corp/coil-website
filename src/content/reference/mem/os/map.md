---
slug: "mem/os/map"
title: "map"
description: "len bytes of zeroed, readable and writable memory, aligned to the page size: its address, or 0 when there is none to be had."
module: "mem::os"
kind: "fn"
name: "map"
signature: "fn map(int len) -> int"
import: "use mem::os::{map};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/mem/os.coil#L10"
order: 0
---

`len` bytes of zeroed, readable and writable memory, aligned to the page size: its address, or `0` when there is none to be had.

## Parameters

| Name | Type |
|------|------|
| `len` | `int` |

## Returns

`int`

## See also

- [`unmap`](/docs/reference/mem/os/unmap): Give back `len` bytes at `addr`, which `map` gave with that length.
- [`release`](/docs/reference/mem/os/release): Give the pages of `len` mapped bytes at `addr` back to the OS but keep the range: it reads as zeros after.
- [`protect`](/docs/reference/mem/os/protect): Set the access of the mapped pages of `len` bytes at `addr` (page aligned): `0` none (a guard page), `1` read, `2` read and write.
- [`page_size`](/docs/reference/mem/os/page_size): The OS's page size in bytes.
