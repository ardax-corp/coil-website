---
slug: "prelude/thread/atomic_cas"
title: "atomic_cas"
description: "Stores new in the atomic cell if it holds expected; returns the value it held. For the high-level API, use thread::Atomic::compare_exchange."
module: "prelude::thread"
kind: "fn"
name: "atomic_cas"
signature: "fn atomic_cas(Mutex<int> cell, int expected, int new) -> int"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/prelude/thread.coil#L230"
order: 18
---

Stores `new` in the atomic `cell` if it holds `expected`; returns the value it held. For the high-level API, use [`thread::Atomic::compare_exchange`](/docs/reference/thread/Atomic/compare_exchange).

## Parameters

| Name | Type |
|------|------|
| `cell` | `Mutex<int>` |
| `expected` | `int` |
| `new` | `int` |

## Returns

`int`

## Examples

```text
use thread::Atomic;

let a = Atomic::new(1);
```

## See also

- [`Atomic::compare_exchange`](/docs/reference/thread/Atomic/compare_exchange)
- [`lock_acquire`](/docs/reference/prelude/thread/lock_acquire): Locks `m`, parking the running task while another holds it.
- [`lock_release`](/docs/reference/prelude/thread/lock_release): Unlocks `m`; a no-op when it is not locked.
- [`lock_load`](/docs/reference/prelude/thread/lock_load): A copy of the value `m` guards, read while the caller holds `m`.
- [`lock_store`](/docs/reference/prelude/thread/lock_store): Makes `value` the value `m` guards, while the caller holds `m`.
- [`rw_acquire_read`](/docs/reference/prelude/thread/rw_acquire_read): A shared hold on `lock`, parking the task while a writer holds it.
- [`rw_acquire_write`](/docs/reference/prelude/thread/rw_acquire_write): The exclusive hold on `lock`, parking the task while any holds it.
- [`rw_try_read`](/docs/reference/prelude/thread/rw_try_read): A shared hold on `lock` if one is free now, without waiting.
