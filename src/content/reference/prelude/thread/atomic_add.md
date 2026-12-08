---
slug: "prelude/thread/atomic_add"
title: "atomic_add"
description: "Adds delta to the atomic cell and returns the value before. Low-level: use thread::Atomic::add."
module: "prelude::thread"
kind: "fn"
name: "atomic_add"
signature: "fn atomic_add(Mutex<int> cell, int delta) -> int"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/builtin_docs/prelude/thread.coil#L208"
order: 16
---

Adds `delta` to the atomic `cell` and returns the value before. Low-level: use [`thread::Atomic::add`](/docs/reference/thread/Atomic/add).

## Parameters

| Name | Type |
|------|------|
| `cell` | `Mutex<int>` |
| `delta` | `int` |

## Returns

`int`

## Examples

```text
use thread::Atomic;

let before = Atomic::new(1).add(2);
```

## See also

- [`Atomic::add`](/docs/reference/thread/Atomic/add)
- [`lock_acquire`](/docs/reference/prelude/thread/lock_acquire): Locks `m`, parking the running task while another holds it.
- [`lock_release`](/docs/reference/prelude/thread/lock_release): Unlocks `m`; a no-op when it is not locked.
- [`lock_load`](/docs/reference/prelude/thread/lock_load): A copy of the value `m` guards, read while the caller holds `m`.
- [`lock_store`](/docs/reference/prelude/thread/lock_store): Makes `value` the value `m` guards, while the caller holds `m`.
- [`rw_acquire_read`](/docs/reference/prelude/thread/rw_acquire_read): A shared hold on `lock`, parking the task while a writer holds it.
- [`rw_acquire_write`](/docs/reference/prelude/thread/rw_acquire_write): The exclusive hold on `lock`, parking the task while any holds it.
- [`rw_try_read`](/docs/reference/prelude/thread/rw_try_read): A shared hold on `lock` if one is free now, without waiting.
