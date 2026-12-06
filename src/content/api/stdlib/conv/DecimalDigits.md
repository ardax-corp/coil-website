---
slug: "stdlib/conv/DecimalDigits"
package: "stdlib"
title: "DecimalDigits"
description: "A nonnegative decimal 0.d[0] d[1] ... * 10^dp that shifts by powers of two exactly: the slow path of parse_float (the simple decimal conversion of Go's strconv)."
module: "conv"
kind: "class"
name: "DecimalDigits"
signature: "class DecimalDigits"
import: "use conv::{DecimalDigits};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/conv.coil#L275"
order: 0
---

A nonnegative decimal `0.d[0] d[1] ... * 10^dp` that shifts by powers of two exactly: the slow path of [`parse_float`](/packages/stdlib/reference/conv/parse_float) (the simple decimal conversion of Go's `strconv`).

## Associated functions

| Name | Description |
|------|-------------|
| [`read`](/packages/stdlib/reference/conv/DecimalDigits/read) | The digits of the mantissa `b[start..end]` (digits and at most one `.`), its decimal point at `dp`. |
| [`of_int`](/packages/stdlib/reference/conv/DecimalDigits/of_int) | The digits of `m`, which has `nd` of them (`nd <= 18`), its decimal point at `dp`. |

## Methods

| Name | Description |
|------|-------------|
| [`to_float`](/packages/stdlib/reference/conv/DecimalDigits/to_float) | The double nearest the decimal. |
| [`to_float32`](/packages/stdlib/reference/conv/DecimalDigits/to_float32) | The single nearest the decimal (rounded once, from the decimal). |

## See also

- [`conv::parse_float`](/packages/stdlib/reference/conv/parse_float)
