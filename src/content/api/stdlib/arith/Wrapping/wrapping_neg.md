---
slug: "stdlib/arith/Wrapping/wrapping_neg"
package: "stdlib"
title: "Wrapping::wrapping_neg"
description: "-a modulo 2^64 (INT_MIN stays INT_MIN)."
module: "arith"
kind: "method"
name: "wrapping_neg"
parent: "Wrapping"
signature: "fn wrapping_neg(S a) -> S"
import: "use arith::{Wrapping};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/859519b750b0a81ce538e3a88aac4e2e55cda7bd/src/arith.coil#L97"
order: 5
---

`-a` modulo 2^64 ([`INT_MIN`](/packages/stdlib/reference/arith/INT_MIN) stays [`INT_MIN`](/packages/stdlib/reference/arith/INT_MIN)).

## Parameters

| Name | Type |
|------|------|
| `a` | `S` |

## Returns

`S`

## See also

- [`arith::INT_MIN`](/packages/stdlib/reference/arith/INT_MIN)
- [`Wrapping`](/packages/stdlib/reference/arith/Wrapping): Integer arithmetic that wraps around modulo 2^64 instead of panicking.
- [`Wrapping::wrapping_add`](/packages/stdlib/reference/arith/Wrapping/wrapping_add): `a + b` modulo 2^64.
- [`Wrapping::wrapping_sub`](/packages/stdlib/reference/arith/Wrapping/wrapping_sub): `a - b` modulo 2^64.
- [`Wrapping::wrapping_mul`](/packages/stdlib/reference/arith/Wrapping/wrapping_mul): `a * b` modulo 2^64.
- [`Wrapping::wrapping_div`](/packages/stdlib/reference/arith/Wrapping/wrapping_div): `a / b` truncated, modulo 2^64: `INT_MIN / -1` is `INT_MIN`.
- [`Wrapping::wrapping_rem`](/packages/stdlib/reference/arith/Wrapping/wrapping_rem): `a % b`: `INT_MIN % -1` is `0`, as for `%`.
- [`Wrapping::wrapping_pow`](/packages/stdlib/reference/arith/Wrapping/wrapping_pow): `a ** exp` modulo 2^64.
