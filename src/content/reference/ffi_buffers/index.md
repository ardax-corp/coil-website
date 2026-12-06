---
slug: "ffi_buffers/index"
title: "ffi_buffers"
description: "The ffi_buffers module."
module: "ffi_buffers"
kind: "module"
name: "ffi_buffers"
origin: "embedded"
auto: false
order: 26
---

Written in Coil and shipped inside the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use ffi_buffers::{Float32Buf};
```

## Types

| Name | Description |
|------|-------------|
| [`Float32Buf`](/docs/reference/ffi_buffers/Float32Buf) | A buffer of 32-bit C [`float`](/docs/reference/types/float)s that C reads and writes as a `float *`. |
