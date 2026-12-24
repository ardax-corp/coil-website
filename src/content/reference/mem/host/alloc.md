---
slug: "mem/host/alloc"
title: "alloc"
description: "Allocate positive size bytes aligned to eight, or return zero on failure. Uses the system allocator when no callbacks were installed."
module: "mem::host"
kind: "fn"
name: "alloc"
signature: "fn alloc(int size) -> int"
import: "use mem::host::{alloc};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/mem/host.coil#L8"
order: 1
---

Allocate positive size bytes aligned to eight, or return zero on failure. Uses the system allocator when no callbacks were installed.

## Parameters

| Name | Type |
|------|------|
| `size` | `int` |

## Returns

`int`

## See also

- [`available`](/docs/reference/mem/host/available): Whether the host installed callbacks before the first allocator use.
- [`resize`](/docs/reference/mem/host/resize): Resize a live allocation with its exact size.
- [`free`](/docs/reference/mem/host/free): Free the live allocation once with its exact current size.
