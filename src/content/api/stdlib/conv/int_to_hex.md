---
slug: "stdlib/conv/int_to_hex"
package: "stdlib"
title: "int_to_hex"
description: "Formats n in lowercase hexadecimal without a prefix; a negative n gets a leading -."
module: "conv"
kind: "fn"
name: "int_to_hex"
signature: "fn int_to_hex(int n) -> string"
import: "use conv::{int_to_hex};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/conv.coil#L53"
order: 2
---

Formats `n` in lowercase hexadecimal without a prefix; a negative `n` gets a leading `-`.

## Parameters

| Name | Type |
|------|------|
| `n` | `int` |

## Returns

`string`

## Examples

```coil
use conv::{int_to_hex};
use tests::assert;
assert!(int_to_hex(255) == "ff");
```

## See also

- [`int_to_dec`](/packages/stdlib/reference/conv/int_to_dec): Formats `n` in decimal; the same as `format("%i", n)`.
- [`int_to_bin`](/packages/stdlib/reference/conv/int_to_bin): Formats `n` in binary without a prefix; a negative `n` gets a leading `-`.
- [`parse_int_radix`](/packages/stdlib/reference/conv/parse_int_radix): Parses an integer written in base `radix`, which must be 10 or 16.
- [`parse_int`](/packages/stdlib/reference/conv/parse_int): Parses a decimal integer, such as `"42"`, `"-7"` or `"+3"`.
- [`parse_float`](/packages/stdlib/reference/conv/parse_float): Parses a decimal float such as `"3.5"`, `"-0.25"`, `"1e3"` or `"42"`.
- [`parse_float32`](/packages/stdlib/reference/conv/parse_float32): Parses a decimal float such as `"3.5"`, `"-0.25"`, `"1e3"` or `"42"` as a `float32`: the single nearest the text, halfway cases to even, rounded once from the decimal (never through a double), so it agrees with C `strtof`.
