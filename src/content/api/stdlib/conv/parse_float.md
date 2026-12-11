---
slug: "stdlib/conv/parse_float"
package: "stdlib"
title: "parse_float"
description: "Parses a decimal float such as \"3.5\", \"-0.25\", \"1e3\" or \"42\"."
module: "conv"
kind: "fn"
name: "parse_float"
signature: "fn parse_float(string s) -> Result<float, string>"
import: "use conv::{parse_float};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/conv.coil#L608"
order: 6
---

Parses a decimal float such as `"3.5"`, `"-0.25"`, `"1e3"` or `"42"`.

A sign and an exponent (`e` or `E`) are accepted. Whitespace is not part
of a number: trim the text first when it may have any. The text is read in
place, never copied.

The result is the double nearest the text, halfway cases to even, so the
shortest text `format("%f", x)` prints parses back to `x`. Text past the
largest double gives infinity, and text below the smallest gives zero.

## Parameters

| Name | Type |
|------|------|
| `s` | `string` |

## Returns

`Result<float, string>`

## Errors

`Err("invalid float")` when `s` is not a number.

## Examples

```coil
use conv::{parse_float};
use tests::assert;
assert!((parse_float("2.5").ok() ?? 0.0) == 2.5);
assert!((parse_float("1e3").ok() ?? 0.0) == 1000.0);
assert!(parse_float("abc").is_err());
```

## See also

- [`int_to_dec`](/packages/stdlib/reference/conv/int_to_dec): Formats `n` in decimal; the same as `format("%i", n)`.
- [`int_to_hex`](/packages/stdlib/reference/conv/int_to_hex): Formats `n` in lowercase hexadecimal without a prefix; a negative `n` gets a leading `-`.
- [`int_to_bin`](/packages/stdlib/reference/conv/int_to_bin): Formats `n` in binary without a prefix; a negative `n` gets a leading `-`.
- [`parse_int_radix`](/packages/stdlib/reference/conv/parse_int_radix): Parses an integer written in base `radix`, which must be 10 or 16.
- [`parse_int`](/packages/stdlib/reference/conv/parse_int): Parses a decimal integer, such as `"42"`, `"-7"` or `"+3"`.
- [`parse_float32`](/packages/stdlib/reference/conv/parse_float32): Parses a decimal float such as `"3.5"`, `"-0.25"`, `"1e3"` or `"42"` as a `float32`: the single nearest the text, halfway cases to even, rounded once from the decimal (never through a double), so it agrees with C `strtof`.
