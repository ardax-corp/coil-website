---
slug: "stdlib/num/is_nan"
package: "stdlib"
title: "is_nan"
description: "Returns true when x is NaN (0.0 / 0.0, sqrt(-1.0), …)."
module: "num"
kind: "fn"
name: "is_nan"
signature: "fn is_nan(float x) -> bool"
signatures: ["fn is_nan(float x) -> bool","fn is_nan(float32 x) -> bool"]
import: "use num::{is_nan};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/num.coil#L206"
order: 13
---

Returns `true` when `x` is NaN (`0.0 / 0.0`, `sqrt(-1.0)`, …).

### `fn is_nan(float x) -> bool`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`bool`

### `fn is_nan(float32 x) -> bool`

Whether `x` is NaN.

#### Parameters

| Name | Type |
|------|------|
| `x` | `float32` |

#### Returns

`bool`

## See also

- [`abs`](/packages/stdlib/reference/num/abs): Returns the absolute value of `x`.
- [`min`](/packages/stdlib/reference/num/min): Returns the smaller of `a` and `b` (`a` when they are equal).
- [`max`](/packages/stdlib/reference/num/max): Returns the larger of `a` and `b` (`a` when they are equal).
- [`round`](/packages/stdlib/reference/num/round): Rounds `x` to the nearest whole number; halves round away from zero.
- [`clamp`](/packages/stdlib/reference/num/clamp): Returns `x` limited to the range `lo..=hi`.
- [`signum`](/packages/stdlib/reference/num/signum): Returns `-1`, `0` or `1` by the sign of `x`.
- [`gcd`](/packages/stdlib/reference/num/gcd): Returns the greatest common divisor of `a` and `b`, which should be non-negative.
- [`lcm`](/packages/stdlib/reference/num/lcm): Returns the least common multiple of `a` and `b`, which should be non-negative; `0` when either is `0`.
