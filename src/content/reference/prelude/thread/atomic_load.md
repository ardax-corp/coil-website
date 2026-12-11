---
slug: "prelude/thread/atomic_load"
title: "atomic_load"
description: "The value of the atomic cell. Low-level: use thread::Atomic::load."
module: "prelude::thread"
kind: "fn"
name: "atomic_load"
signature: "fn atomic_load(Mutex<int> cell) -> int"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/builtin_docs/prelude/thread.coil#L186"
order: 14
---

The value of the atomic `cell`. Low-level: use [`thread::Atomic::load`](/docs/reference/thread/Atomic/load).

## Parameters

| Name | Type |
|------|------|
| `cell` | `Mutex<int>` |

## Returns

`int`

## Examples

```text
use thread::Atomic;

let n = Atomic::new(3).load();
```

## See also

- [`Atomic::load`](/docs/reference/thread/Atomic/load)
- [`lock_acquire`](/docs/reference/prelude/thread/lock_acquire): Locks `m`, parking the running task while another holds it.
- [`lock_release`](/docs/reference/prelude/thread/lock_release): Unlocks `m`; a no-op when it is not locked.
- [`lock_load`](/docs/reference/prelude/thread/lock_load): A copy of the value `m` guards, read while the caller holds `m`.
- [`lock_store`](/docs/reference/prelude/thread/lock_store): Makes `value` the value `m` guards, while the caller holds `m`.
- [`rw_acquire_read`](/docs/reference/prelude/thread/rw_acquire_read): A shared hold on `lock`, parking the task while a writer holds it.
- [`rw_acquire_write`](/docs/reference/prelude/thread/rw_acquire_write): The exclusive hold on `lock`, parking the task while any holds it.
- [`rw_try_read`](/docs/reference/prelude/thread/rw_try_read): A shared hold on `lock` if one is free now, without waiting.
