---
slug: "gc/heap_bytes"
title: "heap_bytes"
description: "Returns the size of the managed heap in bytes."
module: "gc"
kind: "fn"
name: "heap_bytes"
signature: "fn heap_bytes() -> int"
import: "use gc::{heap_bytes};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/builtin_docs/gc.coil#L159"
order: 7
---

Returns the size of the managed heap in bytes.

This counts only the memory of Coil values: not native libraries, stacks
or other process memory.

## Returns

`int`

## Examples

```coil
use gc::{heap_bytes};
use tests::assert;
let v = Vec::from([1, 2, 3]);
assert!(heap_bytes() > 0 && v.len() == 3);
```

## See also

- [`root`](/docs/reference/gc/fn.root): Pins `value` so it stays alive while the returned `Root` does.
- [`get`](/docs/reference/gc/get): Returns the pinned value, leaving the pin in place.
- [`unroot`](/docs/reference/gc/unroot): Releases the pin and returns the value it held.
- [`weak`](/docs/reference/gc/fn.weak): Makes a handle to `value` that does not keep it alive.
- [`upgrade`](/docs/reference/gc/upgrade): Returns the value while it is still alive, `None` once it was freed.
- [`collect`](/docs/reference/gc/collect): Runs every pending `fn drop()` and the cycle collector now, and returns the number of bytes freed.
- [`set_auto_collect`](/docs/reference/gc/set_auto_collect): Turns the cycle collector's automatic runs on this thread's heap on or off, and returns the setting it replaced.
