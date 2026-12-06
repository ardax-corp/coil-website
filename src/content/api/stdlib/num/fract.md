---
slug: "stdlib/num/fract"
package: "stdlib"
title: "fract"
description: "Returns the fractional part of x, x - trunc(x); it has the sign of x."
module: "num"
kind: "fn"
name: "fract"
signature: "fn fract(float x) -> float"
signatures: ["fn fract(float x) -> float","fn fract(float32 x) -> float32"]
import: "use num::{fract};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/num.coil#L201"
order: 12
---

Returns the fractional part of `x`, `x - trunc(x)`; it has the sign of `x`.

### `fn fract(float x) -> float`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`float`

### `fn fract(float32 x) -> float32`

The fraction of `x`: `x - trunc(x)`.

#### Parameters

| Name | Type |
|------|------|
| `x` | `float32` |

#### Returns

`float32`

## See also

- [`abs`](/packages/stdlib/reference/num/abs): Returns the absolute value of `x`.
- [`min`](/packages/stdlib/reference/num/min): Returns the smaller of `a` and `b` (`a` when they are equal).
- [`max`](/packages/stdlib/reference/num/max): Returns the larger of `a` and `b` (`a` when they are equal).
- [`round`](/packages/stdlib/reference/num/round): Rounds `x` to the nearest whole number; halves round away from zero.
- [`clamp`](/packages/stdlib/reference/num/clamp): Returns `x` limited to the range `lo..=hi`.
- [`signum`](/packages/stdlib/reference/num/signum): Returns `-1`, `0` or `1` by the sign of `x`.
- [`gcd`](/packages/stdlib/reference/num/gcd): Returns the greatest common divisor of `a` and `b`, which should be non-negative.
- [`lcm`](/packages/stdlib/reference/num/lcm): Returns the least common multiple of `a` and `b`, which should be non-negative; `0` when either is `0`.
