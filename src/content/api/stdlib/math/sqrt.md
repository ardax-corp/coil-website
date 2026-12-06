---
slug: "stdlib/math/sqrt"
package: "stdlib"
title: "sqrt"
description: "Returns the square root of x, correctly rounded."
module: "math"
kind: "fn"
name: "sqrt"
signature: "fn sqrt(float x) -> float"
signatures: ["fn sqrt(float x) -> float","fn sqrt(float32 x) -> float32"]
import: "use math::{sqrt};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/math.coil#L710"
order: 2
---

Returns the square root of `x`, correctly rounded.

Negative `x` gives NaN; `-0.0` gives `-0.0`.

### `fn sqrt(float x) -> float`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`float`

### `fn sqrt(float32 x) -> float32`

`sqrt` of a `float32`, rounded to the nearest single.

#### Parameters

| Name | Type |
|------|------|
| `x` | `float32` |

#### Returns

`float32`

## Examples

```coil
use math::{sqrt};
use tests::assert;
assert!(sqrt(9.0) == 3.0);
assert!(sqrt(2.0) == 1.4142135623730951);
assert!(sqrt(-1.0) != sqrt(-1.0));
```

## See also

- [`floor`](/packages/stdlib/reference/math/floor): Returns the largest whole number not greater than `x`.
- [`ceil`](/packages/stdlib/reference/math/ceil): Returns the smallest whole number not less than `x`.
- [`cbrt`](/packages/stdlib/reference/math/cbrt): Returns the cube root of `x`, correctly rounded; negative `x` gives a negative root.
- [`exp`](/packages/stdlib/reference/math/exp): Returns e raised to the power `x`.
- [`ln`](/packages/stdlib/reference/math/ln): Returns the natural logarithm of `x`.
- [`log2`](/packages/stdlib/reference/math/log2): Returns the base-2 logarithm of `x`; exact powers of two give whole numbers.
- [`log10`](/packages/stdlib/reference/math/log10): Returns the base-10 logarithm of `x`.
- [`sin`](/packages/stdlib/reference/math/sin): Returns the sine of `x` radians.
