---
slug: "prelude/thread/atomic_swap"
title: "atomic_swap"
description: "Makes value the value of the atomic cell and returns the value before. Low-level: use thread::Atomic::swap."
module: "prelude::thread"
kind: "fn"
name: "atomic_swap"
signature: "fn atomic_swap(Mutex<int> cell, int value) -> int"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/builtin_docs/prelude/thread.coil#L219"
order: 17
---

Makes `value` the value of the atomic `cell` and returns the value before. Low-level: use [`thread::Atomic::swap`](/docs/reference/thread/Atomic/swap).

## Parameters

| Name | Type |
|------|------|
| `cell` | `Mutex<int>` |
| `value` | `int` |

## Returns

`int`

## Examples

```text
use thread::Atomic;

let before = Atomic::new(1).swap(2);
```

## See also

- [`Atomic::swap`](/docs/reference/thread/Atomic/swap)
- [`lock_acquire`](/docs/reference/prelude/thread/lock_acquire): Locks `m`, parking the running task while another holds it.
- [`lock_release`](/docs/reference/prelude/thread/lock_release): Unlocks `m`; a no-op when it is not locked.
- [`lock_load`](/docs/reference/prelude/thread/lock_load): A copy of the value `m` guards, read while the caller holds `m`.
- [`lock_store`](/docs/reference/prelude/thread/lock_store): Makes `value` the value `m` guards, while the caller holds `m`.
- [`rw_acquire_read`](/docs/reference/prelude/thread/rw_acquire_read): A shared hold on `lock`, parking the task while a writer holds it.
- [`rw_acquire_write`](/docs/reference/prelude/thread/rw_acquire_write): The exclusive hold on `lock`, parking the task while any holds it.
- [`rw_try_read`](/docs/reference/prelude/thread/rw_try_read): A shared hold on `lock` if one is free now, without waiting.
