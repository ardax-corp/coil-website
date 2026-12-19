---
slug: "mem/os/protect"
title: "protect"
description: "Set the access of the mapped pages of len bytes at addr (page aligned): 0 none (a guard page), 1 read, 2 read and write. Whether it was done: an embedding's allocator and wasm keep pages as they are."
module: "mem::os"
kind: "fn"
name: "protect"
signature: "fn protect(int addr, int len, int access) -> bool"
import: "use mem::os::{protect};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/mem/os.coil#L23"
order: 3
---

Set the access of the mapped pages of `len` bytes at `addr` (page aligned): `0` none (a guard page), `1` read, `2` read and write. Whether it was done: an embedding's allocator and wasm keep pages as they are.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |
| `len` | `int` |
| `access` | `int` |

## Returns

`bool`

## See also

- [`map`](/docs/reference/mem/os/map): `len` bytes of zeroed, readable and writable memory, aligned to the page size: its address, or `0` when there is none to be had.
- [`unmap`](/docs/reference/mem/os/unmap): Give back `len` bytes at `addr`, which `map` gave with that length.
- [`release`](/docs/reference/mem/os/release): Give the pages of `len` mapped bytes at `addr` back to the OS but keep the range: it reads as zeros after.
- [`page_size`](/docs/reference/mem/os/page_size): The OS's page size in bytes.
