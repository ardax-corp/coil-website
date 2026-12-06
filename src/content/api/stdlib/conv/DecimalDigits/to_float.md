---
slug: "stdlib/conv/DecimalDigits/to_float"
package: "stdlib"
title: "DecimalDigits::to_float"
description: "The double nearest the decimal."
module: "conv"
kind: "method"
name: "to_float"
parent: "DecimalDigits"
signature: "pub fn to_float() -> float"
import: "use conv::{DecimalDigits};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/conv.coil#L500"
order: 2
---

The double nearest the decimal.

Called on a `DecimalDigits` value as `value.to_float(…)`.

## Returns

`float`

## See also

- [`DecimalDigits`](/packages/stdlib/reference/conv/DecimalDigits): A nonnegative decimal `0.d[0] d[1] ... * 10^dp` that shifts by powers of two exactly: the slow path of `parse_float` (the simple decimal conversion of Go's `strconv`).
- [`DecimalDigits::read`](/packages/stdlib/reference/conv/DecimalDigits/read): The digits of the mantissa `b[start..end]` (digits and at most one `.`), its decimal point at `dp`.
- [`DecimalDigits::of_int`](/packages/stdlib/reference/conv/DecimalDigits/of_int): The digits of `m`, which has `nd` of them (`nd <= 18`), its decimal point at `dp`.
- [`DecimalDigits::to_float32`](/packages/stdlib/reference/conv/DecimalDigits/to_float32): The single nearest the decimal (rounded once, from the decimal).
