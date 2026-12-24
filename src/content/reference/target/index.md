---
slug: "target/index"
title: "target"
description: "The target module."
module: "target"
kind: "module"
name: "target"
origin: "builtin"
auto: false
order: 22
---

Built into the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use target::{os, arch};
```

## Functions

| Name | Description |
|------|-------------|
| [`os`](/docs/reference/target/os) | Returns the operating system the program is built for: `"linux"`, `"macos"`, `"windows"`, `"freebsd"` or `"wasi"`. |
| [`arch`](/docs/reference/target/arch) | Returns the CPU architecture the program is built for: `"x86_64"`, `"aarch64"`, `"wasm32"`, …. |
| [`family`](/docs/reference/target/family) | Returns the target family: `"unix"` (Linux, macOS, the BSDs), `"windows"` or `"wasm"`. |
| [`env`](/docs/reference/target/env) | Returns the C environment of the target: `"gnu"`, `"musl"`, `"msvc"`, or `""` when the triple names none (macOS, wasm). |
| [`pointer_width`](/docs/reference/target/pointer_width) | Returns the width of a pointer on the target, in bits: `64` or `32`. |
| [`endian`](/docs/reference/target/endian) | Returns the byte order of the target: `"little"` or `"big"`. |
| [`defined`](/docs/reference/target/defined) | Returns whether `--define NAME` (or `--define NAME=VALUE`) was given. |
| [`value`](/docs/reference/target/value) | Returns the value `--define NAME=VALUE` gave `name`: `""` when the name was defined without a value or not at all. |
