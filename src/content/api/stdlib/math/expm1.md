---
slug: "stdlib/math/expm1"
package: "stdlib"
title: "expm1"
description: "expm1 of a float32, rounded to the nearest single."
module: "math"
kind: "fn"
name: "expm1"
signature: "fn expm1(float32 x) -> float32"
import: "use math::{expm1};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/math.coil#L1969"
order: 18
---

`expm1` of a `float32`, rounded to the nearest single.

## Parameters

| Name | Type |
|------|------|
| `x` | `float32` |

## Returns

`float32`

## See also

- [`floor`](/packages/stdlib/reference/math/floor): Returns the largest whole number not greater than `x`.
- [`ceil`](/packages/stdlib/reference/math/ceil): Returns the smallest whole number not less than `x`.
- [`sqrt`](/packages/stdlib/reference/math/sqrt): Returns the square root of `x`, correctly rounded.
- [`cbrt`](/packages/stdlib/reference/math/cbrt): Returns the cube root of `x`, correctly rounded; negative `x` gives a negative root.
- [`exp`](/packages/stdlib/reference/math/exp): Returns e raised to the power `x`.
- [`ln`](/packages/stdlib/reference/math/ln): Returns the natural logarithm of `x`.
- [`log2`](/packages/stdlib/reference/math/log2): Returns the base-2 logarithm of `x`; exact powers of two give whole numbers.
- [`log10`](/packages/stdlib/reference/math/log10): Returns the base-10 logarithm of `x`.
