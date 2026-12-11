---
slug: "stdlib/math/cosh"
package: "stdlib"
title: "cosh"
description: "Returns the hyperbolic cosine of x."
module: "math"
kind: "fn"
name: "cosh"
signature: "fn cosh(float x) -> float"
signatures: ["fn cosh(float x) -> float","fn cosh(float32 x) -> float32"]
import: "use math::{cosh};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/math.coil#L1874"
order: 16
---

Returns the hyperbolic cosine of `x`.

### `fn cosh(float x) -> float`

#### Parameters

| Name | Type |
|------|------|
| `x` | `float` |

#### Returns

`float`

### `fn cosh(float32 x) -> float32`

`cosh` of a `float32`, rounded to the nearest single.

#### Parameters

| Name | Type |
|------|------|
| `x` | `float32` |

#### Returns

`float32`

## Examples

```coil
use math::{cosh};
use tests::assert;
assert!(cosh(0.0) == 1.0);
assert!(cosh(1.0) == 1.5430806348152437);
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
