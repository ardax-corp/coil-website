---
slug: "prelude/thread/buffer_fill"
title: "buffer_fill"
description: "Stores value in the first n elements of the buffer cells. Low-level: use thread::SharedBuffer::fill."
module: "prelude::thread"
kind: "fn"
name: "buffer_fill"
signature: "fn buffer_fill<T>(Mutex<int> cells, int n, T value, int kind)"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/builtin_docs/prelude/thread.coil#L274"
order: 22
---

Stores `value` in the first `n` elements of the buffer `cells`. Low-level: use [`thread::SharedBuffer::fill`](/docs/reference/thread/SharedBuffer/fill).

## Parameters

| Name | Type |
|------|------|
| `cells` | `Mutex<int>` |
| `n` | `int` |
| `value` | `T` |
| `kind` | `int` |

## Examples

```text
use thread::SharedBuffer;

SharedBuffer::from([1, 2]).fill(0);
```

## See also

- [`SharedBuffer::fill`](/docs/reference/thread/SharedBuffer/fill)
- [`lock_acquire`](/docs/reference/prelude/thread/lock_acquire): Locks `m`, parking the running task while another holds it.
- [`lock_release`](/docs/reference/prelude/thread/lock_release): Unlocks `m`; a no-op when it is not locked.
- [`lock_load`](/docs/reference/prelude/thread/lock_load): A copy of the value `m` guards, read while the caller holds `m`.
- [`lock_store`](/docs/reference/prelude/thread/lock_store): Makes `value` the value `m` guards, while the caller holds `m`.
- [`rw_acquire_read`](/docs/reference/prelude/thread/rw_acquire_read): A shared hold on `lock`, parking the task while a writer holds it.
- [`rw_acquire_write`](/docs/reference/prelude/thread/rw_acquire_write): The exclusive hold on `lock`, parking the task while any holds it.
- [`rw_try_read`](/docs/reference/prelude/thread/rw_try_read): A shared hold on `lock` if one is free now, without waiting.
