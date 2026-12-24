---
slug: "string/formatting/index"
title: "string::formatting"
description: "The string::formatting module."
module: "string::formatting"
kind: "module"
name: "string::formatting"
origin: "embedded"
auto: false
order: 34
---

Written in Coil and shipped inside the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use string::formatting::{begin, takes_argument};
```

## Functions

| Name | Description |
|------|-------------|
| [`begin`](/docs/reference/string/formatting/begin) | An output buffer for a format of `fmt`. |
| [`takes_argument`](/docs/reference/string/formatting/takes_argument) | Whether `c` is a letter that takes an argument (`%i`, `%u`, `%x`, `%b`, `%z`, `%p`, `%f`, `%s`). |
| [`copy_literal`](/docs/reference/string/formatting/copy_literal) | MIR turns this loop into a scan and a single buffer extension. |
| [`walk`](/docs/reference/string/formatting/walk) | Copy `fmt` from byte `at` to `out` up to its next specifier that takes an argument: `%%` as `%`, and an unknown `%X` or a trailing `%` as they are. |
| [`copy_run`](/docs/reference/string/formatting/copy_run) | Append bytes `from..to` of `s` to `out` (a loop the compiler turns into one copy). |
| [`push_text`](/docs/reference/string/formatting/push_text) | Append `s`'s bytes to `out`. |
| [`push_neg_digits`](/docs/reference/string/formatting/push_neg_digits) | Append the decimal digits of `-v`, for `v <= 0` (so [`int`](/docs/reference/types/int)'s least value has digits too). |
| [`push_int`](/docs/reference/string/formatting/push_int) | Append `v` in decimal, as `%i` writes it. |
| [`push_uint`](/docs/reference/string/formatting/push_uint) | Append `v`'s 64 bits as an unsigned decimal, as `%u` writes it. |
| [`push_radix`](/docs/reference/string/formatting/push_radix) | Append `v`'s 64 bits in base `1 << bits` (4: lowercase hex, 1: binary), with at least `width` digits. |
| [`push_word`](/docs/reference/string/formatting/push_word) | Render word `v` as letter `c` asks: `%i`, `%u`, `%x`, `%b`, `%z`, `%p`. |
| [`float_text`](/docs/reference/string/formatting/float_text) | A float's text, the runtime's (`%f`). |
| [`int_arg`](/docs/reference/string/formatting/int_arg) | The next argument, a word ([`int`](/docs/reference/types/int), [`byte`](/docs/reference/types/byte) or a scalar enum's): copy `fmt` from `at` up to its next specifier and render `v` by it. |
| [`bool_arg`](/docs/reference/string/formatting/bool_arg) | [[`int_arg`](/docs/reference/string/formatting/int_arg)] of a [`bool`](/docs/reference/types/bool), which is the word `1` or `0`. |
| [`float_arg`](/docs/reference/string/formatting/float_arg) | [[`int_arg`](/docs/reference/string/formatting/int_arg)] of a [`float`](/docs/reference/types/float), which `%f` renders. |
| [`str_arg`](/docs/reference/string/formatting/str_arg) | [[`int_arg`](/docs/reference/string/formatting/int_arg)] of a [`string`](/docs/reference/types/string), which `%s` appends. |
| [`finish`](/docs/reference/string/formatting/finish) | The rest of `fmt` from `at`, then the text. |
| [`literal`](/docs/reference/string/formatting/literal) | A format of no arguments: `fmt` with each `%%` as `%`, the rest as it is (`fmt` itself when it has no `%%`). |
