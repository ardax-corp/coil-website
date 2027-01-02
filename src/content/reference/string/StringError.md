---
slug: "string/StringError"
title: "StringError"
description: "The error of from_bytes and slice_bytes."
module: "string"
kind: "enum"
name: "StringError"
signature: "enum StringError"
import: "use string::{StringError};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/4e370ed3dd0e02bcb83aa7eb4642ca32b528a65f/compiler/src/builtin_docs/string.coil#L6"
order: 0
---

The error of [`from_bytes`](/docs/reference/string/from_bytes) and [`slice_bytes`](/docs/reference/string/slice_bytes).

It implements [`Show`](/docs/reference/prelude/ops/Show), so `format("%v", e)` gives the variant name.

## Variants

### `InvalidUtf8` {#variant-invalidutf8}

The bytes are not valid UTF-8.

### `NotCharBoundary` {#variant-notcharboundary}

A byte offset falls inside a multi-byte character.

## See also

- [`string::from_bytes`](/docs/reference/string/from_bytes)
- [`string::slice_bytes`](/docs/reference/string/slice_bytes)
- [`Show`](/docs/reference/prelude/ops/Show)
