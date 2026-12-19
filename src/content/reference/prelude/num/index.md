---
slug: "prelude/num/index"
title: "prelude::num"
description: "The prelude::num module."
module: "prelude::num"
kind: "module"
name: "prelude::num"
origin: "builtin"
auto: true
order: 6
---

Built into the compiler.

## Functions

| Name | Description |
|------|-------------|
| [`sqrt`](/docs/reference/prelude/num/sqrt) | The square root of `x`, correctly rounded: NaN when `x` is negative, `-0.0` for `-0.0`. |
| [`wrapping_add`](/docs/reference/prelude/num/wrapping_add) | `a + b` modulo 2^64. |
| [`wrapping_sub`](/docs/reference/prelude/num/wrapping_sub) | `a - b` modulo 2^64. |
| [`wrapping_mul`](/docs/reference/prelude/num/wrapping_mul) | `a * b` modulo 2^64. |
| [`wrapping_neg`](/docs/reference/prelude/num/wrapping_neg) | `-a` modulo 2^64: `INT_MIN` stays `INT_MIN`. |
| [`mul_fits`](/docs/reference/prelude/num/mul_fits) | Whether `a * b` fits an [`int`](/docs/reference/types/int), so that `a * b` does not panic. |
