---
slug: "target/pointer_width"
title: "pointer_width"
description: "Returns the width of a pointer on the target, in bits: 64 or 32."
module: "target"
kind: "fn"
name: "pointer_width"
signature: "fn pointer_width() -> int"
import: "use target::{pointer_width};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/target.coil#L71"
order: 4
---

Returns the width of a pointer on the target, in bits: `64` or `32`.

## Returns

`int`

## Examples

```coil
use target;
use tests::assert;
let width = target::pointer_width();
assert!(width == 64 || width == 32);
```

## See also

- [`os`](/docs/reference/target/os): Returns the operating system the program is built for: `"linux"`, `"macos"`, `"windows"`, `"freebsd"` or `"wasi"`.
- [`arch`](/docs/reference/target/arch): Returns the CPU architecture the program is built for: `"x86_64"`, `"aarch64"`, `"wasm32"`, ….
- [`family`](/docs/reference/target/family): Returns the target family: `"unix"` (Linux, macOS, the BSDs), `"windows"` or `"wasm"`.
- [`env`](/docs/reference/target/env): Returns the C environment of the target: `"gnu"`, `"musl"`, `"msvc"`, or `""` when the triple names none (macOS, wasm).
- [`endian`](/docs/reference/target/endian): Returns the byte order of the target: `"little"` or `"big"`.
- [`defined`](/docs/reference/target/defined): Returns whether `--define NAME` (or `--define NAME=VALUE`) was given.
- [`value`](/docs/reference/target/value): Returns the value `--define NAME=VALUE` gave `name`: `""` when the name was defined without a value or not at all.
