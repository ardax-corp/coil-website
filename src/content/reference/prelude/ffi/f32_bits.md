---
slug: "prelude/ffi/f32_bits"
title: "f32_bits"
description: "The IEEE 754 single-precision bits of value (rounded to f32), in the low 32 bits of an int. Low-level: used by ffi buffers that hold f32 elements."
module: "prelude::ffi"
kind: "fn"
name: "f32_bits"
signature: "fn f32_bits(float value) -> int"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/builtin_docs/prelude/ffi.coil#L12"
order: 0
---

The IEEE 754 single-precision bits of `value` (rounded to `f32`), in the low 32 bits of an [`int`](/docs/reference/types/int). Low-level: used by [`ffi`](/docs/reference/ffi) buffers that hold `f32` elements.

## Parameters

| Name | Type |
|------|------|
| `value` | `float` |

## Returns

`int`

## Examples

```text
use prelude::ffi::f32_bits;

let bits = f32_bits(1.0); // 0x3f800000
```

## See also

- [`int`](/docs/reference/types/int)
- [`ffi`](/docs/reference/ffi)
- [`f32_from_bits`](/docs/reference/prelude/ffi/f32_from_bits): The `float` whose IEEE 754 single-precision bits are the low 32 bits of `bits`.
