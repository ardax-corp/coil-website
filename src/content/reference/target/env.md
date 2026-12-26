---
slug: "target/env"
title: "env"
description: "Returns the C environment of the target: \"gnu\", \"musl\", \"msvc\", or \"\" when the triple names none (macOS, wasm)."
module: "target"
kind: "fn"
name: "env"
signature: "fn env() -> string"
import: "use target::{env};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/target.coil#L59"
order: 3
---

Returns the C environment of the target: `"gnu"`, `"musl"`, `"msvc"`, or `""` when the triple names none (macOS, wasm).

## Returns

`string`

## Examples

```coil
use target;
comptime if target::env() == "musl" {
    let static_libc = true;
}
```

## See also

- [`os`](/docs/reference/target/os): Returns the operating system the program is built for: `"linux"`, `"macos"`, `"windows"`, `"freebsd"` or `"wasi"`.
- [`arch`](/docs/reference/target/arch): Returns the CPU architecture the program is built for: `"x86_64"`, `"aarch64"`, `"wasm32"`, ….
- [`family`](/docs/reference/target/family): Returns the target family: `"unix"` (Linux, macOS, the BSDs), `"windows"` or `"wasm"`.
- [`pointer_width`](/docs/reference/target/pointer_width): Returns the width of a pointer on the target, in bits: `64` or `32`.
- [`endian`](/docs/reference/target/endian): Returns the byte order of the target: `"little"` or `"big"`.
- [`defined`](/docs/reference/target/defined): Returns whether `--define NAME` (or `--define NAME=VALUE`) was given.
- [`value`](/docs/reference/target/value): Returns the value `--define NAME=VALUE` gave `name`: `""` when the name was defined without a value or not at all.
