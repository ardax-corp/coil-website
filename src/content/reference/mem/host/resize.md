---
slug: "mem/host/resize"
title: "resize"
description: "Resize a live allocation with its exact size. On failure, return zero and keep the old bytes alive. On success, only the returned address is live."
module: "mem::host"
kind: "fn"
name: "resize"
signature: "fn resize(int addr, int old_size, int size) -> int"
import: "use mem::host::{resize};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/mem/host.coil#L12"
order: 2
---

Resize a live allocation with its exact size. On failure, return zero and keep the old bytes alive. On success, only the returned address is live.

## Parameters

| Name | Type |
|------|------|
| `addr` | `int` |
| `old_size` | `int` |
| `size` | `int` |

## Returns

`int`

## See also

- [`available`](/docs/reference/mem/host/available): Whether the host installed callbacks before the first allocator use.
- [`alloc`](/docs/reference/mem/host/alloc): Allocate positive size bytes aligned to eight, or return zero on failure.
- [`free`](/docs/reference/mem/host/free): Free the live allocation once with its exact current size.
