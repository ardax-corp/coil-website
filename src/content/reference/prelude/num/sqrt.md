---
slug: "prelude/num/sqrt"
title: "sqrt"
description: "The square root of x, correctly rounded: NaN when x is negative, -0.0 for -0.0."
module: "prelude::num"
kind: "fn"
name: "sqrt"
signature: "fn sqrt(float x) -> float"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/prelude/num.coil#L18"
order: 0
---

The square root of `x`, correctly rounded: NaN when `x` is negative, `-0.0` for `-0.0`.

## Parameters

| Name | Type |
|------|------|
| `x` | `float` |

## Returns

`float`

## Examples

```text
use prelude::num::sqrt;

let r = sqrt(2.0);
```

## See also

- [`wrapping_add`](/docs/reference/prelude/num/wrapping_add): `a + b` modulo 2^64.
- [`wrapping_sub`](/docs/reference/prelude/num/wrapping_sub): `a - b` modulo 2^64.
- [`wrapping_mul`](/docs/reference/prelude/num/wrapping_mul): `a * b` modulo 2^64.
- [`wrapping_neg`](/docs/reference/prelude/num/wrapping_neg): `-a` modulo 2^64: `INT_MIN` stays `INT_MIN`.
- [`mul_fits`](/docs/reference/prelude/num/mul_fits): Whether `a * b` fits an `int`, so that `a * b` does not panic.
