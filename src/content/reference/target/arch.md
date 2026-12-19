---
slug: "target/arch"
title: "arch"
description: "Returns the CPU architecture the program is built for: \"x86_64\", \"aarch64\", \"wasm32\", …."
module: "target"
kind: "fn"
name: "arch"
signature: "fn arch() -> string"
import: "use target::{arch};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/target.coil#L33"
order: 1
---

Returns the CPU architecture the program is built for: `"x86_64"`, `"aarch64"`, `"wasm32"`, ….

## Returns

`string`

## Examples

```coil
use target;
use tests::assert;
assert!(target::arch() != "");
```

## See also

- [`os`](/docs/reference/target/os): Returns the operating system the program is built for: `"linux"`, `"macos"`, `"windows"`, `"freebsd"` or `"wasi"`.
- [`family`](/docs/reference/target/family): Returns the target family: `"unix"` (Linux, macOS, the BSDs), `"windows"` or `"wasm"`.
- [`env`](/docs/reference/target/env): Returns the C environment of the target: `"gnu"`, `"musl"`, `"msvc"`, or `""` when the triple names none (macOS, wasm).
- [`pointer_width`](/docs/reference/target/pointer_width): Returns the width of a pointer on the target, in bits: `64` or `32`.
- [`endian`](/docs/reference/target/endian): Returns the byte order of the target: `"little"` or `"big"`.
- [`defined`](/docs/reference/target/defined): Returns whether `--define NAME` (or `--define NAME=VALUE`) was given.
- [`value`](/docs/reference/target/value): Returns the value `--define NAME=VALUE` gave `name`: `""` when the name was defined without a value or not at all.
