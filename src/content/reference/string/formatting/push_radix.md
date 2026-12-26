---
slug: "string/formatting/push_radix"
title: "push_radix"
description: "Append v's 64 bits in base 1 << bits (4: lowercase hex, 1: binary), with at least width digits."
module: "string::formatting"
kind: "fn"
name: "push_radix"
signature: "fn push_radix(Vec<byte> out, int v, int bits, int width)"
import: "use string::formatting::{push_radix};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/string/formatting.coil#L150"
order: 9
---

Append `v`'s 64 bits in base `1 << bits` (4: lowercase hex, 1: binary), with at least `width` digits.

## Parameters

| Name | Type |
|------|------|
| `out` | `Vec<byte>` |
| `v` | `int` |
| `bits` | `int` |
| `width` | `int` |

## See also

- [`begin`](/docs/reference/string/formatting/begin): An output buffer for a format of `fmt`.
- [`takes_argument`](/docs/reference/string/formatting/takes_argument): Whether `c` is a letter that takes an argument (`%i`, `%u`, `%x`, `%b`, `%z`, `%p`, `%f`, `%s`).
- [`copy_literal`](/docs/reference/string/formatting/copy_literal): MIR turns this loop into a scan and a single buffer extension.
- [`walk`](/docs/reference/string/formatting/walk): Copy `fmt` from byte `at` to `out` up to its next specifier that takes an argument: `%%` as `%`, and an unknown `%X` or a trailing `%` as they are.
- [`copy_run`](/docs/reference/string/formatting/copy_run): Append bytes `from..to` of `s` to `out` (a loop the compiler turns into one copy).
- [`push_text`](/docs/reference/string/formatting/push_text): Append `s`'s bytes to `out`.
- [`push_neg_digits`](/docs/reference/string/formatting/push_neg_digits): Append the decimal digits of `-v`, for `v <= 0` (so `int`'s least value has digits too).
- [`push_int`](/docs/reference/string/formatting/push_int): Append `v` in decimal, as `%i` writes it.
