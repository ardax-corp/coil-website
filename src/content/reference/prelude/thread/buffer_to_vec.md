---
slug: "prelude/thread/buffer_to_vec"
title: "buffer_to_vec"
description: "A new Vec of the first n elements of the buffer cells. Low-level: use thread::SharedBuffer::to_vec."
module: "prelude::thread"
kind: "fn"
name: "buffer_to_vec"
signature: "fn buffer_to_vec<T>(Mutex<int> cells, int n, int kind) -> Vec<T>"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/builtin_docs/prelude/thread.coil#L285"
order: 23
---

A new [`Vec`](/docs/reference/prelude/Vec) of the first `n` elements of the buffer `cells`. Low-level: use [`thread::SharedBuffer::to_vec`](/docs/reference/thread/SharedBuffer/to_vec).

## Parameters

| Name | Type |
|------|------|
| `cells` | `Mutex<int>` |
| `n` | `int` |
| `kind` | `int` |

## Returns

`Vec<T>`

## Examples

```text
use thread::SharedBuffer;

let v = SharedBuffer::from([1, 2]).to_vec();
```

## See also

- [`Vec`](/docs/reference/prelude/Vec)
- [`SharedBuffer::to_vec`](/docs/reference/thread/SharedBuffer/to_vec)
- [`lock_acquire`](/docs/reference/prelude/thread/lock_acquire): Locks `m`, parking the running task while another holds it.
- [`lock_release`](/docs/reference/prelude/thread/lock_release): Unlocks `m`; a no-op when it is not locked.
- [`lock_load`](/docs/reference/prelude/thread/lock_load): A copy of the value `m` guards, read while the caller holds `m`.
- [`lock_store`](/docs/reference/prelude/thread/lock_store): Makes `value` the value `m` guards, while the caller holds `m`.
- [`rw_acquire_read`](/docs/reference/prelude/thread/rw_acquire_read): A shared hold on `lock`, parking the task while a writer holds it.
- [`rw_acquire_write`](/docs/reference/prelude/thread/rw_acquire_write): The exclusive hold on `lock`, parking the task while any holds it.
