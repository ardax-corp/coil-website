---
slug: "string/formatting/int_arg"
title: "int_arg"
description: "The next argument, a word (int, byte or a scalar enum's): copy fmt from at up to its next specifier and render v by it. Returns where the walk goes on."
module: "string::formatting"
kind: "fn"
name: "int_arg"
signature: "fn int_arg(string fmt, int at, Vec<byte> out, int v) -> int"
import: "use string::formatting::{int_arg};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/string/formatting.coil#L199"
order: 12
---

The next argument, a word ([`int`](/docs/reference/types/int), [`byte`](/docs/reference/types/byte) or a scalar enum's): copy `fmt` from `at` up to its next specifier and render `v` by it. Returns where the walk goes on.

## Parameters

| Name | Type |
|------|------|
| `fmt` | `string` |
| `at` | `int` |
| `out` | `Vec<byte>` |
| `v` | `int` |

## Returns

`int`

## See also

- [`int`](/docs/reference/types/int)
- [`byte`](/docs/reference/types/byte)
- [`begin`](/docs/reference/string/formatting/begin): An output buffer for a format of `fmt`.
- [`takes_argument`](/docs/reference/string/formatting/takes_argument): Whether `c` is a letter that takes an argument (`%i`, `%u`, `%x`, `%b`, `%z`, `%p`, `%f`, `%s`).
- [`copy_literal`](/docs/reference/string/formatting/copy_literal): MIR turns this loop into a scan and a single buffer extension.
- [`walk`](/docs/reference/string/formatting/walk): Copy `fmt` from byte `at` to `out` up to its next specifier that takes an argument: `%%` as `%`, and an unknown `%X` or a trailing `%` as they are.
- [`copy_run`](/docs/reference/string/formatting/copy_run): Append bytes `from..to` of `s` to `out` (a loop the compiler turns into one copy).
- [`push_text`](/docs/reference/string/formatting/push_text): Append `s`'s bytes to `out`.
