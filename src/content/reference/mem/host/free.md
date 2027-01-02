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
source: "https://github.com/ardax-corp/coil-lang/blob/4e370ed3dd0e02bcb83aa7eb4642ca32b528a65f/compiler/src/builtin_docs/mem/host.coil#L15"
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
