---
slug: "stdlib/conv/DecimalDigits/to_float"
package: "stdlib"
title: "DecimalDigits::to_float"
description: "The double nearest the decimal: scale it into [0.5, 1) by powers of two, then round its top 53 bits (or the subnormal's fewer)."
module: "conv"
kind: "method"
name: "to_float"
parent: "DecimalDigits"
signature: "pub fn to_float() -> float"
import: "use conv::{DecimalDigits};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/597d093c9d316048b9e3587e828ef391006555b1/src/conv.coil#L515"
order: 2
---

The double nearest the decimal: scale it into `[0.5, 1)` by powers of two, then round its top 53 bits (or the subnormal's fewer).

Called on a `DecimalDigits` value as `value.to_float(…)`.

## Returns

`float`

## See also

- [`DecimalDigits`](/packages/stdlib/reference/conv/DecimalDigits): A nonnegative decimal `0.d[0] d[1] ... * 10^dp` that shifts by powers of two exactly: the slow path of `parse_float` (the simple decimal conversion of Go's `strconv`).
- [`DecimalDigits::read`](/packages/stdlib/reference/conv/DecimalDigits/read): The digits of the mantissa `b[start..end]` (digits and at most one `.`), its decimal point at `dp`.
- [`DecimalDigits::of_int`](/packages/stdlib/reference/conv/DecimalDigits/of_int): The digits of `m`, which has `nd` of them (`nd <= 18`), its decimal point at `dp`.
