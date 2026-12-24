---
slug: "mem/os/page_size"
title: "page_size"
description: "The OS's page size in bytes."
module: "mem::os"
kind: "fn"
name: "page_size"
signature: "fn page_size() -> int"
import: "use mem::os::{page_size};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/mem/os.coil#L26"
order: 4
---

The OS's page size in bytes.

## Returns

`int`

## See also

- [`map`](/docs/reference/mem/os/map): `len` bytes of zeroed, readable and writable memory, aligned to the page size: its address, or `0` when there is none to be had.
- [`unmap`](/docs/reference/mem/os/unmap): Give back `len` bytes at `addr`, which `map` gave with that length.
- [`release`](/docs/reference/mem/os/release): Give the pages of `len` mapped bytes at `addr` back to the OS but keep the range: it reads as zeros after.
- [`protect`](/docs/reference/mem/os/protect): Set the access of the mapped pages of `len` bytes at `addr` (page aligned): `0` none (a guard page), `1` read, `2` read and write.
