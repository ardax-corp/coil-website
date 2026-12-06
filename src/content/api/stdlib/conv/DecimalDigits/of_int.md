---
slug: "stdlib/conv/DecimalDigits/of_int"
package: "stdlib"
title: "DecimalDigits::of_int"
description: "The digits of m, which has nd of them (nd <= 18), its decimal point at dp."
module: "conv"
kind: "static method"
name: "of_int"
parent: "DecimalDigits"
signature: "pub static fn of_int(int m, int nd, int dp) -> DecimalDigits"
import: "use conv::{DecimalDigits};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/conv.coil#L311"
order: 1
---

The digits of `m`, which has `nd` of them (`nd <= 18`), its decimal point at `dp`.

## Parameters

| Name | Type |
|------|------|
| `m` | `int` |
| `nd` | `int` |
| `dp` | `int` |

## Returns

`DecimalDigits`

## See also

- [`DecimalDigits`](/packages/stdlib/reference/conv/DecimalDigits): A nonnegative decimal `0.d[0] d[1] ... * 10^dp` that shifts by powers of two exactly: the slow path of `parse_float` (the simple decimal conversion of Go's `strconv`).
- [`DecimalDigits::read`](/packages/stdlib/reference/conv/DecimalDigits/read): The digits of the mantissa `b[start..end]` (digits and at most one `.`), its decimal point at `dp`.
- [`DecimalDigits::to_float`](/packages/stdlib/reference/conv/DecimalDigits/to_float): The double nearest the decimal.
- [`DecimalDigits::to_float32`](/packages/stdlib/reference/conv/DecimalDigits/to_float32): The single nearest the decimal (rounded once, from the decimal).
