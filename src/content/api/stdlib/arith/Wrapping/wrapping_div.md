---
slug: "stdlib/arith/Wrapping/wrapping_div"
package: "stdlib"
title: "Wrapping::wrapping_div"
description: "a / b truncated, modulo 2^64: INT_MIN / -1 is INT_MIN. Panics with division by zero when b == 0, like /."
module: "arith"
kind: "method"
name: "wrapping_div"
parent: "Wrapping"
signature: "fn wrapping_div(S a, S b) -> S"
import: "use arith::{Wrapping};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/0181c4aae53defaa0413aa197f5f6ce87e059b40/src/arith.coil#L91"
order: 3
---

`a / b` truncated, modulo 2^64: `INT_MIN / -1` is [`INT_MIN`](/packages/stdlib/reference/arith/INT_MIN). Panics with `division by zero` when `b == 0`, like `/`.

## Parameters

| Name | Type |
|------|------|
| `a` | `S` |
| `b` | `S` |

## Returns

`S`

## See also

- [`arith::INT_MIN`](/packages/stdlib/reference/arith/INT_MIN)
- [`Wrapping`](/packages/stdlib/reference/arith/Wrapping): Integer arithmetic that wraps around modulo 2^64 instead of panicking.
- [`Wrapping::wrapping_add`](/packages/stdlib/reference/arith/Wrapping/wrapping_add): `a + b` modulo 2^64.
- [`Wrapping::wrapping_sub`](/packages/stdlib/reference/arith/Wrapping/wrapping_sub): `a - b` modulo 2^64.
- [`Wrapping::wrapping_mul`](/packages/stdlib/reference/arith/Wrapping/wrapping_mul): `a * b` modulo 2^64.
- [`Wrapping::wrapping_rem`](/packages/stdlib/reference/arith/Wrapping/wrapping_rem): `a % b`: `INT_MIN % -1` is `0`, as for `%`.
- [`Wrapping::wrapping_neg`](/packages/stdlib/reference/arith/Wrapping/wrapping_neg): `-a` modulo 2^64 (`INT_MIN` stays `INT_MIN`).
- [`Wrapping::wrapping_pow`](/packages/stdlib/reference/arith/Wrapping/wrapping_pow): `a ** exp` modulo 2^64.
