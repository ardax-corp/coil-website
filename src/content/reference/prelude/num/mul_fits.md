---
slug: "prelude/num/mul_fits"
title: "mul_fits"
description: "Whether a * b fits an int, so that a * b does not panic."
module: "prelude::num"
kind: "fn"
name: "mul_fits"
signature: "fn mul_fits(int a, int b) -> bool"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/prelude/num.coil#L33"
order: 5
---

Whether `a * b` fits an [`int`](/docs/reference/types/int), so that `a * b` does not panic.

## Parameters

| Name | Type |
|------|------|
| `a` | `int` |
| `b` | `int` |

## Returns

`bool`

## See also

- [`int`](/docs/reference/types/int)
- [`sqrt`](/docs/reference/prelude/num/sqrt): The square root of `x`, correctly rounded: NaN when `x` is negative, `-0.0` for `-0.0`.
- [`wrapping_add`](/docs/reference/prelude/num/wrapping_add): `a + b` modulo 2^64.
- [`wrapping_sub`](/docs/reference/prelude/num/wrapping_sub): `a - b` modulo 2^64.
- [`wrapping_mul`](/docs/reference/prelude/num/wrapping_mul): `a * b` modulo 2^64.
- [`wrapping_neg`](/docs/reference/prelude/num/wrapping_neg): `-a` modulo 2^64: `INT_MIN` stays `INT_MIN`.
