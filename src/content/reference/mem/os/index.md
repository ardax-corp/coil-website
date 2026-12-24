---
slug: "mem/os/index"
title: "mem::os"
description: "The mem::os module."
module: "mem::os"
kind: "module"
name: "mem::os"
origin: "builtin"
auto: false
order: 11
---

Built into the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use mem::os::{map, unmap};
```

## Functions

| Name | Description |
|------|-------------|
| [`map`](/docs/reference/mem/os/map) | `len` bytes of zeroed, readable and writable memory, aligned to the page size: its address, or `0` when there is none to be had. |
| [`unmap`](/docs/reference/mem/os/unmap) | Give back `len` bytes at `addr`, which [`map`](/docs/reference/mem/os/map) gave with that length. |
| [`release`](/docs/reference/mem/os/release) | Give the pages of `len` mapped bytes at `addr` back to the OS but keep the range: it reads as zeros after. |
| [`protect`](/docs/reference/mem/os/protect) | Set the access of the mapped pages of `len` bytes at `addr` (page aligned): `0` none (a guard page), `1` read, `2` read and write. |
| [`page_size`](/docs/reference/mem/os/page_size) | The OS's page size in bytes. |
