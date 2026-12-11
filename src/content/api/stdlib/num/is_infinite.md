---
slug: "stdlib/num/is_infinite"
package: "stdlib"
title: "is_infinite"
description: "Returns true when x is positive or negative infinity."
module: "num"
kind: "fn"
name: "is_infinite"
signature: "fn is_infinite(float x) -> bool"
signatures: ["fn is_infinite(float x) -> bool","fn is_infinite(float32 x) -> bool"]
import: "use num::{is_infinite};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/num.coil#L211"
order: 14
---

Returns `true` when `x` is positive or negative infinity.

### `fn is_infinite(float x) -> bool`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`bool`

### `fn is_infinite(float32 x) -> bool`

Whether `x` is an infinity.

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
