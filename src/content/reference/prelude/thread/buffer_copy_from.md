---
slug: "prelude/thread/buffer_copy_from"
title: "buffer_copy_from"
description: "Stores src's elements in the buffer cells from element offset on. Low-level: use thread::SharedBuffer::copy_from."
module: "prelude::thread"
kind: "fn"
name: "buffer_copy_from"
signature: "fn buffer_copy_from<T>(Mutex<int> cells, Vec<T> src, int offset, int kind)"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/3e90ab2216c25b36da2c1bb000eb67fb4054824d/compiler/src/builtin_docs/prelude/thread.coil#L297"
order: 24
---

Stores `src`'s elements in the buffer `cells` from element `offset` on. Low-level: use [`thread::SharedBuffer::copy_from`](/docs/reference/thread/SharedBuffer/copy_from).

## Parameters

| Name | Type |
|------|------|
| `cells` | `Mutex<int>` |
| `src` | `Vec<T>` |
| `offset` | `int` |
| `kind` | `int` |

## Examples

```text
use thread::SharedBuffer;

let b: SharedBuffer<int> = SharedBuffer::new(4);
b.copy_from([1, 2], 2);
```

## See also

- [`SharedBuffer::copy_from`](/docs/reference/thread/SharedBuffer/copy_from)
- [`lock_acquire`](/docs/reference/prelude/thread/lock_acquire): Locks `m`, parking the running task while another holds it.
- [`lock_release`](/docs/reference/prelude/thread/lock_release): Unlocks `m`; a no-op when it is not locked.
- [`lock_load`](/docs/reference/prelude/thread/lock_load): A copy of the value `m` guards, read while the caller holds `m`.
- [`lock_store`](/docs/reference/prelude/thread/lock_store): Makes `value` the value `m` guards, while the caller holds `m`.
- [`rw_acquire_read`](/docs/reference/prelude/thread/rw_acquire_read): A shared hold on `lock`, parking the task while a writer holds it.
- [`rw_acquire_write`](/docs/reference/prelude/thread/rw_acquire_write): The exclusive hold on `lock`, parking the task while any holds it.
- [`rw_try_read`](/docs/reference/prelude/thread/rw_try_read): A shared hold on `lock` if one is free now, without waiting.
