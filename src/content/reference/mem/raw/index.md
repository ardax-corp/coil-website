---
slug: "mem/raw/index"
title: "mem::raw"
description: "The mem::raw module."
module: "mem::raw"
kind: "module"
name: "mem::raw"
origin: "builtin"
auto: false
order: 7
---

Built into the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use mem::raw::{load8, load16};
```

## Functions

| Name | Description |
|------|-------------|
| [`load8`](/docs/reference/mem/raw/load8) | The byte at `addr`, zero-extended. |
| [`load16`](/docs/reference/mem/raw/load16) | The two bytes at `addr` (native byte order), zero-extended. |
| [`load32`](/docs/reference/mem/raw/load32) | The four bytes at `addr` (native byte order), zero-extended. |
| [`load64`](/docs/reference/mem/raw/load64) | The word at `addr`. |
| [`store8`](/docs/reference/mem/raw/store8) | Store the low byte of `v` at `addr`. |
| [`store16`](/docs/reference/mem/raw/store16) | Store the low two bytes of `v` at `addr`. |
| [`store32`](/docs/reference/mem/raw/store32) | Store the low four bytes of `v` at `addr`. |
| [`store64`](/docs/reference/mem/raw/store64) | Store the word `v` at `addr`. |
| [`cas64`](/docs/reference/mem/raw/cas64) | If the word at `addr` is `expected`, replace it with `new`, atomically and sequentially consistent. |
| [`fetch_add64`](/docs/reference/mem/raw/fetch_add64) | Add `delta` to the word at `addr`, wrapping, atomically and sequentially consistent. |
| [`copy`](/docs/reference/mem/raw/copy) | Copy `n` bytes from `src` to `dst`. |
| [`heap`](/docs/reference/mem/raw/heap) | The address of the heap running the call, `0` where none runs Coil code. |
| [`shares`](/docs/reference/mem/raw/shares) | Whether an object of one heap may be named from another's: the program starts threads. |
| [`cyclic`](/docs/reference/mem/raw/cyclic) | Whether the program has a type whose objects can close a reference cycle: a hook that takes an owner off an object that lives on then marks it for the cycle collector. |
| [`layout`](/docs/reference/mem/raw/layout) | The running runtime's value of layout entry `which` (`common::memory_layout`'s indices: an object header's and a heap's byte offsets, their flags), `-1` for no entry. |
