---
slug: "ffi/types/Float32"
title: "Float32"
description: "FFI tag for a 32-bit float (C float), passed from and returned as a Coil float32."
module: "ffi::types"
kind: "class"
name: "Float32"
signature: "class Float32"
import: "use ffi::types::{Float32};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/builtin_docs/ffi/types.coil#L172"
order: 17
---

FFI tag for a 32-bit float (C [`float`](/docs/reference/types/float)), passed from and returned as a Coil `float32`.

Written `float32` in an `extern` block or an `extern struct` field. The
value crosses as it is, with no rounding either way; a [`float`](/docs/reference/types/float) converts
with `as float32`. A `float32` passed to a C variadic `...` goes as a
`double`, as C promotes it.

## Examples

```text
extern "geom" {
    fn half(float32 x) -> float32; // float half(float x)
}

let h = half(3.0); // 1.5
```

## See also

- [`float`](/docs/reference/types/float)
- [`Int`](/docs/reference/ffi/types/Int): FFI tag for a 64-bit signed integer (`int64_t`), passed from and returned as `int`.
- [`Float`](/docs/reference/ffi/types/Float): FFI tag for a 64-bit float (`double`), passed from and returned as `float`.
- [`String`](/docs/reference/ffi/types/String): FFI tag for a NUL-terminated C string (`const char *`), passed from and returned as `string`.
- [`Void`](/docs/reference/ffi/types/Void): FFI tag for no value (`void`), valid only as a return type.
- [`Bool`](/docs/reference/ffi/types/Bool): FFI tag for a C `bool` (one byte, `0` or `1`), passed from and returned as `bool`.
- [`Int8`](/docs/reference/ffi/types/Int8): FFI tag for an 8-bit signed integer (`int8_t`), passed from and returned as `int`.
- [`Int16`](/docs/reference/ffi/types/Int16): FFI tag for a 16-bit signed integer (`int16_t`), passed from and returned as `int`.
