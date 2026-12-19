---
slug: "mem/host/available"
title: "available"
description: "Whether the host installed callbacks before the first allocator use."
module: "mem::host"
kind: "fn"
name: "available"
signature: "fn available() -> bool"
import: "use mem::host::{available};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/mem/host.coil#L4"
order: 0
---

Whether the host installed callbacks before the first allocator use.

## Returns

`bool`

## See also

- [`alloc`](/docs/reference/mem/host/alloc): Allocate positive size bytes aligned to eight, or return zero on failure.
- [`resize`](/docs/reference/mem/host/resize): Resize a live allocation with its exact size.
- [`free`](/docs/reference/mem/host/free): Free the live allocation once with its exact current size.
