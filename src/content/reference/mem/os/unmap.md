---
slug: "mem/os/unmap"
title: "unmap"
description: "Give back len bytes at addr, which map gave with that length."
module: "mem::os"
kind: "fn"
name: "unmap"
signature: "fn unmap(int addr, int len)"
import: "use mem::os::{unmap};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/mem/os.coil#L13"
order: 1
---

Give back `len` bytes at `addr`, which [`map`](/docs/reference/mem/os/map) gave with that length.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |
| `len` | `int` |

## See also

- [`mem::os::map`](/docs/reference/mem/os/map)
- [`release`](/docs/reference/mem/os/release): Give the pages of `len` mapped bytes at `addr` back to the OS but keep the range: it reads as zeros after.
- [`protect`](/docs/reference/mem/os/protect): Set the access of the mapped pages of `len` bytes at `addr` (page aligned): `0` none (a guard page), `1` read, `2` read and write.
- [`page_size`](/docs/reference/mem/os/page_size): The OS's page size in bytes.
