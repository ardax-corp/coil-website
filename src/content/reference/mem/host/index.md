---
slug: "mem/host/index"
title: "mem::host"
description: "The mem::host module."
module: "mem::host"
kind: "module"
name: "mem::host"
origin: "builtin"
auto: false
order: 10
---

Built into the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use mem::host::{available, alloc};
```

## Functions

| Name | Description |
|------|-------------|
| [`available`](/docs/reference/mem/host/available) | Whether the host installed callbacks before the first allocator use. |
| [`alloc`](/docs/reference/mem/host/alloc) | Allocate positive size bytes aligned to eight, or return zero on failure. |
| [`resize`](/docs/reference/mem/host/resize) | Resize a live allocation with its exact size. |
| [`free`](/docs/reference/mem/host/free) | Free the live allocation once with its exact current size. |
