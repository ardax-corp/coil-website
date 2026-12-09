---
slug: "prelude/ffi/f32_from_bits"
title: "f32_from_bits"
description: "The float whose IEEE 754 single-precision bits are the low 32 bits of bits. Low-level: used by ffi buffers that hold f32 elements."
module: "prelude::ffi"
kind: "fn"
name: "f32_from_bits"
signature: "fn f32_from_bits(int bits) -> float"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/builtin_docs/prelude/ffi.coil#L23"
order: 1
---

The [`float`](/docs/reference/types/float) whose IEEE 754 single-precision bits are the low 32 bits of `bits`. Low-level: used by [`ffi`](/docs/reference/ffi) buffers that hold `f32` elements.

## Parameters

| Name | Type |
|------|------|
| `bits` | `int` |

## Returns

`float`

## Examples

```text
use prelude::ffi::f32_from_bits;

let x = f32_from_bits(0x3f800000); // 1.0
```

## See also

- [`float`](/docs/reference/types/float)
- [`ffi`](/docs/reference/ffi)
- [`f32_bits`](/docs/reference/prelude/ffi/f32_bits): The IEEE 754 single-precision bits of `value` (rounded to `f32`), in the low 32 bits of an `int`.
