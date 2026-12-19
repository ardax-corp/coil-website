---
slug: "mem/host/free"
title: "free"
description: "Free the live allocation once with its exact current size."
module: "mem::host"
kind: "fn"
name: "free"
signature: "fn free(int addr, int size)"
import: "use mem::host::{free};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/mem/host.coil#L15"
order: 3
---

Free the live allocation once with its exact current size.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |
| `size` | `int` |

## See also

- [`available`](/docs/reference/mem/host/available): Whether the host installed callbacks before the first allocator use.
- [`alloc`](/docs/reference/mem/host/alloc): Allocate positive size bytes aligned to eight, or return zero on failure.
- [`resize`](/docs/reference/mem/host/resize): Resize a live allocation with its exact size.
