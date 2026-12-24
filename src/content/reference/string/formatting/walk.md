---
slug: "string/formatting/walk"
title: "walk"
description: "Copy fmt from byte at to out up to its next specifier that takes an argument: %% as %, and an unknown %X or a trailing % as they are. Returns the index of that specifier's letter, or fmt.len() when there is none."
module: "string::formatting"
kind: "fn"
name: "walk"
signature: "fn walk(string fmt, int at, Vec<byte> out) -> int"
import: "use string::formatting::{walk};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/string/formatting.coil#L54"
order: 3
---

Copy `fmt` from byte `at` to `out` up to its next specifier that takes an argument: `%%` as `%`, and an unknown `%X` or a trailing `%` as they are. Returns the index of that specifier's letter, or `fmt.len()` when there is none.

## Parameters

| Name | Type |
|------|------|
| `fmt` | `string` |
| `at` | `int` |
| `out` | `Vec<byte>` |

## Returns

`int`

## See also

- [`begin`](/docs/reference/string/formatting/begin): An output buffer for a format of `fmt`.
- [`takes_argument`](/docs/reference/string/formatting/takes_argument): Whether `c` is a letter that takes an argument (`%i`, `%u`, `%x`, `%b`, `%z`, `%p`, `%f`, `%s`).
- [`copy_literal`](/docs/reference/string/formatting/copy_literal): MIR turns this loop into a scan and a single buffer extension.
- [`copy_run`](/docs/reference/string/formatting/copy_run): Append bytes `from..to` of `s` to `out` (a loop the compiler turns into one copy).
- [`push_text`](/docs/reference/string/formatting/push_text): Append `s`'s bytes to `out`.
- [`push_neg_digits`](/docs/reference/string/formatting/push_neg_digits): Append the decimal digits of `-v`, for `v <= 0` (so `int`'s least value has digits too).
- [`push_int`](/docs/reference/string/formatting/push_int): Append `v` in decimal, as `%i` writes it.
- [`push_uint`](/docs/reference/string/formatting/push_uint): Append `v`'s 64 bits as an unsigned decimal, as `%u` writes it.
