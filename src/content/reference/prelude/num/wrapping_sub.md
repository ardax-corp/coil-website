---
slug: "prelude/num/wrapping_sub"
title: "wrapping_sub"
description: "a - b modulo 2^64."
module: "prelude::num"
kind: "fn"
name: "wrapping_sub"
signature: "fn wrapping_sub(int a, int b) -> int"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/prelude/num.coil#L24"
order: 2
---

`a - b` modulo 2^64.

## Parameters

| Name | Type |
|------|------|
| `a` | `int` |
| `b` | `int` |

## Returns

`int`

## See also

- [`sqrt`](/docs/reference/prelude/num/sqrt): The square root of `x`, correctly rounded: NaN when `x` is negative, `-0.0` for `-0.0`.
- [`wrapping_add`](/docs/reference/prelude/num/wrapping_add): `a + b` modulo 2^64.
- [`wrapping_mul`](/docs/reference/prelude/num/wrapping_mul): `a * b` modulo 2^64.
- [`wrapping_neg`](/docs/reference/prelude/num/wrapping_neg): `-a` modulo 2^64: `INT_MIN` stays `INT_MIN`.
- [`mul_fits`](/docs/reference/prelude/num/mul_fits): Whether `a * b` fits an `int`, so that `a * b` does not panic.
