---
slug: "stdlib/conv/DecimalDigits/read"
package: "stdlib"
title: "DecimalDigits::read"
description: "The digits of the mantissa b[start..end] (digits and at most one .), its decimal point at dp."
module: "conv"
kind: "static method"
name: "read"
parent: "DecimalDigits"
signature: "pub static fn read(Vec<byte> b, int start, int end, int dp) -> DecimalDigits"
import: "use conv::{DecimalDigits};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/597d093c9d316048b9e3587e828ef391006555b1/src/conv.coil#L301"
order: 0
---

The digits of the mantissa `b[start..end]` (digits and at most one `.`), its decimal point at `dp`.

## Parameters

| Name | Type |
|------|------|
| `b` | `Vec<byte>` |
| `start` | `int` |
| `end` | `int` |
| `dp` | `int` |

## Returns

`DecimalDigits`

## See also

- [`DecimalDigits`](/packages/stdlib/reference/conv/DecimalDigits): A nonnegative decimal `0.d[0] d[1] ... * 10^dp` that shifts by powers of two exactly: the slow path of `parse_float` (the simple decimal conversion of Go's `strconv`).
- [`DecimalDigits::of_int`](/packages/stdlib/reference/conv/DecimalDigits/of_int): The digits of `m`, which has `nd` of them (`nd <= 18`), its decimal point at `dp`.
- [`DecimalDigits::to_float`](/packages/stdlib/reference/conv/DecimalDigits/to_float): The double nearest the decimal: scale it into `[0.5, 1)` by powers of two, then round its top 53 bits (or the subnormal's fewer).
