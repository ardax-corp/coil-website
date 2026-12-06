---
slug: "thread_locks/out_of_range"
title: "out_of_range"
description: "The panic of a SharedBuffer index out of range, out of line."
module: "thread_locks"
kind: "fn"
name: "out_of_range"
signature: "fn out_of_range(string op, int i, int n)"
import: "use thread_locks::{out_of_range};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/f12f64f8e623e065e1534846922c191a5991135f/compiler/src/prelude/thread_locks.coil#L120"
order: 4
---

The panic of a [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer) index out of range, out of line.

## Parameters

| Name | Type |
|------|------|
| `op` | `string` |
| `i` | `int` |
| `n` | `int` |

## See also

- [`thread_locks::SharedBuffer`](/docs/reference/thread_locks/SharedBuffer)
- [`with_lock`](/docs/reference/thread_locks/with_lock): Lock `m`, call `f` with its value, keep the first value `f` returns and return the second.
- [`with_read`](/docs/reference/thread_locks/with_read): Call `f` with a copy of `lock`'s value, read under a shared hold that ends before `f` runs.
- [`try_read`](/docs/reference/thread_locks/try_read): `with_read`, or `Err(LockError::WouldBlock)` when a writer holds `lock`.
- [`with_write`](/docs/reference/thread_locks/with_write): Hold `lock` exclusive, call `f` with its value, keep the first value `f` returns and return the second.
- [`try_write`](/docs/reference/thread_locks/try_write): `with_write`, or `Err(LockError::WouldBlock)` when any holds `lock`.
