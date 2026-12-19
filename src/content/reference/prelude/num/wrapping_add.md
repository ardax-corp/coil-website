---
slug: "prelude/num/wrapping_add"
title: "wrapping_add"
description: "a + b modulo 2^64."
module: "prelude::num"
kind: "fn"
name: "wrapping_add"
signature: "fn wrapping_add(int a, int b) -> int"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/prelude/num.coil#L21"
order: 1
---

`a + b` modulo 2^64.

## Parameters

| Name | Type |
|------|------|
| `a` | `int` |
| `b` | `int` |

## Returns

`int`

## See also

- [`sqrt`](/docs/reference/prelude/num/sqrt): The square root of `x`, correctly rounded: NaN when `x` is negative, `-0.0` for `-0.0`.
- [`wrapping_sub`](/docs/reference/prelude/num/wrapping_sub): `a - b` modulo 2^64.
- [`wrapping_mul`](/docs/reference/prelude/num/wrapping_mul): `a * b` modulo 2^64.
- [`wrapping_neg`](/docs/reference/prelude/num/wrapping_neg): `-a` modulo 2^64: `INT_MIN` stays `INT_MIN`.
- [`mul_fits`](/docs/reference/prelude/num/mul_fits): Whether `a * b` fits an `int`, so that `a * b` does not panic.
