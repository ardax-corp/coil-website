---
slug: "stdlib/math/ln"
package: "stdlib"
title: "ln"
description: "Returns the natural logarithm of x."
module: "math"
kind: "fn"
name: "ln"
signature: "fn ln(float x) -> float"
signatures: ["fn ln(float x) -> float","fn ln(float32 x) -> float32"]
import: "use math::{ln};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/math.coil#L1048"
order: 5
---

Returns the natural logarithm of `x`.

`0.0` gives negative infinity and a negative `x` gives NaN.

### `fn ln(float x) -> float`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`float`

### `fn ln(float32 x) -> float32`

`ln` of a `float32`, rounded to the nearest single.

#### Parameters

| Name | Type |
|------|------|
| `x` | `float32` |

#### Returns

`float32`

## Examples

```coil
use math::{ln};
use tests::assert;
assert!(ln(1.0) == 0.0);
assert!(ln(2.718281828459045) == 1.0);
```

## See also

- [`floor`](/packages/stdlib/reference/math/floor): Returns the largest whole number not greater than `x`.
- [`ceil`](/packages/stdlib/reference/math/ceil): Returns the smallest whole number not less than `x`.
- [`sqrt`](/packages/stdlib/reference/math/sqrt): Returns the square root of `x`, correctly rounded.
- [`cbrt`](/packages/stdlib/reference/math/cbrt): Returns the cube root of `x`, correctly rounded; negative `x` gives a negative root.
- [`exp`](/packages/stdlib/reference/math/exp): Returns e raised to the power `x`.
- [`log2`](/packages/stdlib/reference/math/log2): Returns the base-2 logarithm of `x`; exact powers of two give whole numbers.
- [`log10`](/packages/stdlib/reference/math/log10): Returns the base-10 logarithm of `x`.
- [`sin`](/packages/stdlib/reference/math/sin): Returns the sine of `x` radians.
