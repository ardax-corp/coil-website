---
slug: "string/formatting/bool_arg"
title: "bool_arg"
description: "[int_arg] of a bool, which is the word 1 or 0."
module: "string::formatting"
kind: "fn"
name: "bool_arg"
signature: "fn bool_arg(string fmt, int at, Vec<byte> out, bool v) -> int"
import: "use string::formatting::{bool_arg};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/string/formatting.coil#L209"
order: 13
---

[[`int_arg`](/docs/reference/string/formatting/int_arg)] of a [`bool`](/docs/reference/types/bool), which is the word `1` or `0`.

## Parameters

| Name | Type |
|------|------|
| `fmt` | `string` |
| `at` | `int` |
| `out` | `Vec<byte>` |
| `v` | `bool` |

## Returns

`int`

## See also

- [`string::formatting::int_arg`](/docs/reference/string/formatting/int_arg)
- [`bool`](/docs/reference/types/bool)
- [`begin`](/docs/reference/string/formatting/begin): An output buffer for a format of `fmt`.
- [`takes_argument`](/docs/reference/string/formatting/takes_argument): Whether `c` is a letter that takes an argument (`%i`, `%u`, `%x`, `%b`, `%z`, `%p`, `%f`, `%s`).
- [`copy_literal`](/docs/reference/string/formatting/copy_literal): MIR turns this loop into a scan and a single buffer extension.
- [`walk`](/docs/reference/string/formatting/walk): Copy `fmt` from byte `at` to `out` up to its next specifier that takes an argument: `%%` as `%`, and an unknown `%X` or a trailing `%` as they are.
- [`copy_run`](/docs/reference/string/formatting/copy_run): Append bytes `from..to` of `s` to `out` (a loop the compiler turns into one copy).
- [`push_text`](/docs/reference/string/formatting/push_text): Append `s`'s bytes to `out`.
