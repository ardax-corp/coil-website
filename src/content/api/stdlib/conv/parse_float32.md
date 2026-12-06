---
slug: "stdlib/conv/parse_float32"
package: "stdlib"
title: "parse_float32"
description: "Parses a decimal float such as \"3.5\", \"-0.25\", \"1e3\" or \"42\" as a float32: the single nearest the text, halfway cases to even, rounded once from the decimal (never through a double), so it agrees with C strtof. Text past the largest single gives infinity."
module: "conv"
kind: "fn"
name: "parse_float32"
signature: "fn parse_float32(string s) -> Result<float32, string>"
import: "use conv::{parse_float32};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/conv.coil#L613"
order: 7
---

Parses a decimal float such as `"3.5"`, `"-0.25"`, `"1e3"` or `"42"` as a `float32`: the single nearest the text, halfway cases to even, rounded once from the decimal (never through a double), so it agrees with C `strtof`. Text past the largest single gives infinity.

## Parameters

| Name | Type |
|------|------|
| `s` | `string` |

## Returns

`Result<float32, string>`

## Errors

`Err("invalid float")` when `s` is not a number.

## Examples

```coil
use conv::{parse_float32};
use tests::assert;
assert!((parse_float32("0.1").ok() ?? 0.0) == (0.1 as float32));
assert!((parse_float32("1e39").ok() ?? 0.0).show() == "inf");
assert!(parse_float32("abc").is_err());
```

## See also

- [`int_to_dec`](/packages/stdlib/reference/conv/int_to_dec): Formats `n` in decimal; the same as `format("%i", n)`.
- [`int_to_hex`](/packages/stdlib/reference/conv/int_to_hex): Formats `n` in lowercase hexadecimal without a prefix; a negative `n` gets a leading `-`.
- [`int_to_bin`](/packages/stdlib/reference/conv/int_to_bin): Formats `n` in binary without a prefix; a negative `n` gets a leading `-`.
- [`parse_int_radix`](/packages/stdlib/reference/conv/parse_int_radix): Parses an integer written in base `radix`, which must be 10 or 16.
- [`parse_int`](/packages/stdlib/reference/conv/parse_int): Parses a decimal integer, such as `"42"`, `"-7"` or `"+3"`.
- [`parse_float`](/packages/stdlib/reference/conv/parse_float): Parses a decimal float such as `"3.5"`, `"-0.25"`, `"1e3"` or `"42"`.
