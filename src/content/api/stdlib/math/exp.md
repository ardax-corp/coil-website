---
slug: "stdlib/math/exp"
package: "stdlib"
title: "exp"
description: "Returns e raised to the power x."
module: "math"
kind: "fn"
name: "exp"
signature: "fn exp(float x) -> float"
signatures: ["fn exp(float x) -> float","fn exp(float32 x) -> float32"]
import: "use math::{exp};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/math.coil#L867"
order: 4
---

Returns e raised to the power `x`.

Overflows to infinity above about `709.78` and underflows to `0.0` below about `-745.13`.

### `fn exp(float x) -> float`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`float`

### `fn exp(float32 x) -> float32`

`exp` of a `float32`, rounded to the nearest single.

#### Parameters

| Name | Type |
|------|------|
| `x` | `float32` |

#### Returns

`float32`

## Examples

```coil
use math::{exp};
use num::{E};
use tests::assert;
assert!(exp(0.0) == 1.0);
assert!(exp(1.0) == E);
```

## See also

- [`floor`](/packages/stdlib/reference/math/floor): Returns the largest whole number not greater than `x`.
- [`ceil`](/packages/stdlib/reference/math/ceil): Returns the smallest whole number not less than `x`.
- [`sqrt`](/packages/stdlib/reference/math/sqrt): Returns the square root of `x`, correctly rounded.
- [`cbrt`](/packages/stdlib/reference/math/cbrt): Returns the cube root of `x`, correctly rounded; negative `x` gives a negative root.
- [`ln`](/packages/stdlib/reference/math/ln): Returns the natural logarithm of `x`.
- [`log2`](/packages/stdlib/reference/math/log2): Returns the base-2 logarithm of `x`; exact powers of two give whole numbers.
- [`log10`](/packages/stdlib/reference/math/log10): Returns the base-10 logarithm of `x`.
- [`sin`](/packages/stdlib/reference/math/sin): Returns the sine of `x` radians.
