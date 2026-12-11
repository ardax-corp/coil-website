---
slug: "stdlib/num/round"
package: "stdlib"
title: "round"
description: "Rounds x to the nearest whole number; halves round away from zero."
module: "num"
kind: "fn"
name: "round"
signature: "fn round(float x) -> float"
signatures: ["fn round(float x) -> float","fn round(float32 x) -> float32"]
import: "use num::{round};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/num.coil#L91"
order: 6
---

Rounds `x` to the nearest whole number; halves round away from zero.

### `fn round(float x) -> float`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`float`

### `fn round(float32 x) -> float32`

Rounds `x` to the nearest whole number, halves away from zero.

#### Parameters

| Name | Type |
|------|------|
| `x` | `float32` |

#### Returns

`float32`

## Examples

```coil
use num::{round};
use tests::assert;
assert!(round(2.5) == 3.0);
assert!(round(-2.5) == -3.0);
assert!(round(2.4) == 2.0);
```

## See also

- [`abs`](/packages/stdlib/reference/num/abs): Returns the absolute value of `x`.
- [`min`](/packages/stdlib/reference/num/min): Returns the smaller of `a` and `b` (`a` when they are equal).
- [`max`](/packages/stdlib/reference/num/max): Returns the larger of `a` and `b` (`a` when they are equal).
- [`clamp`](/packages/stdlib/reference/num/clamp): Returns `x` limited to the range `lo..=hi`.
- [`signum`](/packages/stdlib/reference/num/signum): Returns `-1`, `0` or `1` by the sign of `x`.
- [`gcd`](/packages/stdlib/reference/num/gcd): Returns the greatest common divisor of `a` and `b`, which should be non-negative.
- [`lcm`](/packages/stdlib/reference/num/lcm): Returns the least common multiple of `a` and `b`, which should be non-negative; `0` when either is `0`.
- [`trunc`](/packages/stdlib/reference/num/trunc): Removes the fractional part of `x`, rounding toward zero.
