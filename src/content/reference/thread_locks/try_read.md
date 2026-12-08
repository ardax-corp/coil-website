---
slug: "thread_locks/try_read"
title: "try_read"
description: "with_read, or Err(LockError::WouldBlock) when a writer holds lock."
module: "thread_locks"
kind: "fn"
name: "try_read"
signature: "fn try_read<T, R>(RwLock<T> lock, T -> R f) -> Result<R, LockError>"
import: "use thread_locks::{try_read};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/thread_locks.coil#L229"
order: 7
---

[`with_read`](/docs/reference/thread_locks/with_read), or `Err(LockError::WouldBlock)` when a writer holds `lock`.

## Parameters

| Name | Type |
|------|------|
| `lock` | `RwLock<T>` |
| `f` | `T -> R` |

## Returns

`Result<R, LockError>`

## See also

- [`thread_locks::with_read`](/docs/reference/thread_locks/with_read)
- [`out_of_range`](/docs/reference/thread_locks/out_of_range): The panic of a `SharedBuffer` index out of range, out of line.
- [`with_lock`](/docs/reference/thread_locks/with_lock): Lock `m`, call `f` with its value, keep the first value `f` returns and return the second.
- [`with_write`](/docs/reference/thread_locks/with_write): Hold `lock` exclusive, call `f` with its value, keep the first value `f` returns and return the second.
- [`try_write`](/docs/reference/thread_locks/try_write): `with_write`, or `Err(LockError::WouldBlock)` when any holds `lock`.
