---
slug: "mem/raw/cyclic"
title: "cyclic"
description: "Whether the program has a type whose objects can close a reference cycle: a hook that takes an owner off an object that lives on then marks it for the cycle collector. Native code makes it a constant of the program, so a hook's test of it folds away."
module: "mem::raw"
kind: "fn"
name: "cyclic"
signature: "fn cyclic() -> bool"
import: "use mem::raw::{cyclic};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/4e370ed3dd0e02bcb83aa7eb4642ca32b528a65f/compiler/src/builtin_docs/mem/raw.coil#L82"
order: 13
---

Whether the program has a type whose objects can close a reference cycle: a hook that takes an owner off an object that lives on then marks it for the cycle collector. Native code makes it a constant of the program, so a hook's test of it folds away.

## Returns

`bool`

## See also

- [`load8`](/docs/reference/mem/raw/load8): The byte at `addr`, zero-extended.
- [`load16`](/docs/reference/mem/raw/load16): The two bytes at `addr` (native byte order), zero-extended.
- [`load32`](/docs/reference/mem/raw/load32): The four bytes at `addr` (native byte order), zero-extended.
- [`load64`](/docs/reference/mem/raw/load64): The word at `addr`.
- [`store8`](/docs/reference/mem/raw/store8): Store the low byte of `v` at `addr`.
- [`store16`](/docs/reference/mem/raw/store16): Store the low two bytes of `v` at `addr`.
- [`store32`](/docs/reference/mem/raw/store32): Store the low four bytes of `v` at `addr`.
- [`store64`](/docs/reference/mem/raw/store64): Store the word `v` at `addr`.
