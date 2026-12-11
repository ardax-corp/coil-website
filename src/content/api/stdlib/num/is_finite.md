---
slug: "stdlib/num/is_finite"
package: "stdlib"
title: "is_finite"
description: "Returns true when x is neither NaN nor infinite."
module: "num"
kind: "fn"
name: "is_finite"
signature: "fn is_finite(float x) -> bool"
signatures: ["fn is_finite(float x) -> bool","fn is_finite(float32 x) -> bool"]
import: "use num::{is_finite};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/num.coil#L225"
order: 15
---

Returns `true` when `x` is neither NaN nor infinite.

### `fn is_finite(float x) -> bool`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`bool`

### `fn is_finite(float32 x) -> bool`

Whether `x` is neither NaN nor an infinity.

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
