---
slug: "string/formatting/copy_run"
title: "copy_run"
description: "Append bytes from..to of s to out (a loop the compiler turns into one copy)."
module: "string::formatting"
kind: "fn"
name: "copy_run"
signature: "fn copy_run(string s, int from, int to, Vec<byte> out)"
import: "use string::formatting::{copy_run};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/string/formatting.coil#L87"
order: 4
---

Append bytes `from..to` of `s` to `out` (a loop the compiler turns into one copy).

## Parameters

| Name | Type |
|------|------|
| `s` | `string` |
| `from` | `int` |
| `to` | `int` |
| `out` | `Vec<byte>` |

## See also

- [`begin`](/docs/reference/string/formatting/begin): An output buffer for a format of `fmt`.
- [`takes_argument`](/docs/reference/string/formatting/takes_argument): Whether `c` is a letter that takes an argument (`%i`, `%u`, `%x`, `%b`, `%z`, `%p`, `%f`, `%s`).
- [`copy_literal`](/docs/reference/string/formatting/copy_literal): MIR turns this loop into a scan and a single buffer extension.
- [`walk`](/docs/reference/string/formatting/walk): Copy `fmt` from byte `at` to `out` up to its next specifier that takes an argument: `%%` as `%`, and an unknown `%X` or a trailing `%` as they are.
- [`push_text`](/docs/reference/string/formatting/push_text): Append `s`'s bytes to `out`.
- [`push_neg_digits`](/docs/reference/string/formatting/push_neg_digits): Append the decimal digits of `-v`, for `v <= 0` (so `int`'s least value has digits too).
- [`push_int`](/docs/reference/string/formatting/push_int): Append `v` in decimal, as `%i` writes it.
- [`push_uint`](/docs/reference/string/formatting/push_uint): Append `v`'s 64 bits as an unsigned decimal, as `%u` writes it.
