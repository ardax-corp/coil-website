---
slug: "gc/set_auto_collect"
title: "set_auto_collect"
description: "Turns the cycle collector's automatic runs on this thread's heap on or off, and returns the setting it replaced. On by default."
module: "gc"
kind: "fn"
name: "set_auto_collect"
signature: "fn set_auto_collect(bool on) -> bool"
import: "use gc::{set_auto_collect};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/builtin_docs/gc.coil#L201"
order: 9
---

Turns the cycle collector's automatic runs on this thread's heap on or off, and returns the setting it replaced. On by default.

Reference counts free a value as soon as its last owner goes, whatever
this says; only reference cycles wait for the cycle collector, which
otherwise runs on its own once the heap has grown enough. Off, it runs
only when [`collect`](/docs/reference/gc/collect) is called. Use it on a thread that must never pause
at an unchosen moment, such as an audio callback, and call [`collect`](/docs/reference/gc/collect)
where a pause is fine. The setting belongs to the calling thread: other
threads keep their own.

## Parameters

| Name | Type |
|------|------|
| `on` | `bool` |

## Returns

`bool`

## Examples

```coil
use gc::{set_auto_collect, collect};
use tests::assert;
let was = set_auto_collect(false);
assert!(was);
let _ = collect();
assert!(!set_auto_collect(true));
```

## See also

- [`gc::collect`](/docs/reference/gc/collect)
- [`root`](/docs/reference/gc/fn.root): Pins `value` so it stays alive while the returned `Root` does.
- [`get`](/docs/reference/gc/get): Returns the pinned value, leaving the pin in place.
- [`unroot`](/docs/reference/gc/unroot): Releases the pin and returns the value it held.
- [`weak`](/docs/reference/gc/fn.weak): Makes a handle to `value` that does not keep it alive.
- [`upgrade`](/docs/reference/gc/upgrade): Returns the value while it is still alive, `None` once it was freed.
- [`heap_bytes`](/docs/reference/gc/heap_bytes): Returns the size of the managed heap in bytes.
