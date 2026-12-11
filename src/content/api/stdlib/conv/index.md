---
slug: "stdlib/conv/index"
package: "stdlib"
title: "conv"
description: "Parse numbers from text and format integers in decimal, hex or binary."
module: "conv"
kind: "module"
name: "conv"
origin: "stdlib"
auto: false
order: 14
---

Parsing returns a [`Result`](/docs/reference/prelude/Result) with a short error message. For building text from several values, [`string::format`](/docs/reference/string/format) is usually simpler.

Part of [coil-stdlib](/packages/stdlib), not the compiler. spool projects declare it as their `stdlib` dependency (`spool new` adds it); with plain `coil`, pass `--root` with the `src` of a coil-stdlib checkout.

Import what you use (`use path::*` is not allowed):

```coil
use conv::{DecimalDigits, int_to_dec};
```

## Types

| Name | Description |
|------|-------------|
| [`DecimalDigits`](/packages/stdlib/reference/conv/DecimalDigits) | A nonnegative decimal `0.d[0] d[1] ... * 10^dp` that shifts by powers of two exactly: the slow path of [`parse_float`](/packages/stdlib/reference/conv/parse_float) (the simple decimal conversion of Go's `strconv`). |

## Functions

| Name | Description |
|------|-------------|
| [`int_to_dec`](/packages/stdlib/reference/conv/int_to_dec) | Formats `n` in decimal; the same as `format("%i", n)`. |
| [`int_to_hex`](/packages/stdlib/reference/conv/int_to_hex) | Formats `n` in lowercase hexadecimal without a prefix; a negative `n` gets a leading `-`. |
| [`int_to_bin`](/packages/stdlib/reference/conv/int_to_bin) | Formats `n` in binary without a prefix; a negative `n` gets a leading `-`. |
| [`parse_int_radix`](/packages/stdlib/reference/conv/parse_int_radix) | Parses an integer written in base `radix`, which must be 10 or 16. |
| [`parse_int`](/packages/stdlib/reference/conv/parse_int) | Parses a decimal integer, such as `"42"`, `"-7"` or `"+3"`. |
| [`parse_float`](/packages/stdlib/reference/conv/parse_float) | Parses a decimal float such as `"3.5"`, `"-0.25"`, `"1e3"` or `"42"`. |
| [`parse_float32`](/packages/stdlib/reference/conv/parse_float32) | Parses a decimal float such as `"3.5"`, `"-0.25"`, `"1e3"` or `"42"` as a `float32`: the single nearest the text, halfway cases to even, rounded once from the decimal (never through a double), so it agrees with C `strtof`. |
