---
slug: "stdlib/math/atan"
package: "stdlib"
title: "atan"
description: "Returns the arc tangent of x, in radians in [-pi/2, pi/2]."
module: "math"
kind: "fn"
name: "atan"
signature: "fn atan(float x) -> float"
signatures: ["fn atan(float x) -> float","fn atan(float32 x) -> float32"]
import: "use math::{atan};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/math.coil#L1603"
order: 11
---

Returns the arc tangent of `x`, in radians in `[-pi/2, pi/2]`.

### `fn atan(float x) -> float`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`float`

### `fn atan(float32 x) -> float32`

`atan` of a `float32`, rounded to the nearest single.

#### Parameters

| Name | Type |
|------|------|
| `x` | `float32` |

#### Returns

`float32`

## Examples

```coil
use math::{atan};
use num::{PI};
use tests::assert;
assert!(atan(0.0) == 0.0);
assert!(atan(1.0) == PI / 4.0);
```

## See also

- [`floor`](/packages/stdlib/reference/math/floor): Returns the largest whole number not greater than `x`.
- [`ceil`](/packages/stdlib/reference/math/ceil): Returns the smallest whole number not less than `x`.
- [`sqrt`](/packages/stdlib/reference/math/sqrt): Returns the square root of `x`, correctly rounded.
- [`cbrt`](/packages/stdlib/reference/math/cbrt): Returns the cube root of `x`, correctly rounded; negative `x` gives a negative root.
- [`exp`](/packages/stdlib/reference/math/exp): Returns e raised to the power `x`.
- [`ln`](/packages/stdlib/reference/math/ln): Returns the natural logarithm of `x`.
- [`log2`](/packages/stdlib/reference/math/log2): Returns the base-2 logarithm of `x`; exact powers of two give whole numbers.
- [`log10`](/packages/stdlib/reference/math/log10): Returns the base-10 logarithm of `x`.
