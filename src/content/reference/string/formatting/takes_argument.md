---
slug: "string/formatting/takes_argument"
title: "takes_argument"
description: "Whether c is a letter that takes an argument (%i, %u, %x, %b, %z, %p, %f, %s)."
module: "string::formatting"
kind: "fn"
name: "takes_argument"
signature: "fn takes_argument(byte c) -> bool"
import: "use string::formatting::{takes_argument};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/string/formatting.coil#L25"
order: 1
---

Whether `c` is a letter that takes an argument (`%i`, `%u`, `%x`, `%b`, `%z`, `%p`, `%f`, `%s`).

## Parameters

| Name | Type |
|------|------|
| `c` | `byte` |

## Returns

`bool`

## See also

- [`begin`](/docs/reference/string/formatting/begin): An output buffer for a format of `fmt`.
- [`copy_literal`](/docs/reference/string/formatting/copy_literal): MIR turns this loop into a scan and a single buffer extension.
- [`walk`](/docs/reference/string/formatting/walk): Copy `fmt` from byte `at` to `out` up to its next specifier that takes an argument: `%%` as `%`, and an unknown `%X` or a trailing `%` as they are.
- [`copy_run`](/docs/reference/string/formatting/copy_run): Append bytes `from..to` of `s` to `out` (a loop the compiler turns into one copy).
- [`push_text`](/docs/reference/string/formatting/push_text): Append `s`'s bytes to `out`.
- [`push_neg_digits`](/docs/reference/string/formatting/push_neg_digits): Append the decimal digits of `-v`, for `v <= 0` (so `int`'s least value has digits too).
- [`push_int`](/docs/reference/string/formatting/push_int): Append `v` in decimal, as `%i` writes it.
- [`push_uint`](/docs/reference/string/formatting/push_uint): Append `v`'s 64 bits as an unsigned decimal, as `%u` writes it.
