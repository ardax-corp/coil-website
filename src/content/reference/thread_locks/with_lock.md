---
slug: "thread_locks/with_lock"
title: "with_lock"
description: "Lock m, call f with its value, keep the first value f returns and return the second."
module: "thread_locks"
kind: "fn"
name: "with_lock"
signature: "fn with_lock<T, R>(Mutex<T> m, T -> (T, R) f) -> Result<R, LockError>"
import: "use thread_locks::{with_lock};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/thread_locks.coil#L209"
order: 5
---

Lock `m`, call `f` with its value, keep the first value `f` returns and return the second.

## Parameters

| Name | Type |
|------|------|
| `m` | `Mutex<T>` |
| `f` | `T -> (T, R)` |

## Returns

`Result<R, LockError>`

## See also

- [`out_of_range`](/docs/reference/thread_locks/out_of_range): The panic of a `SharedBuffer` index out of range, out of line.
- [`with_read`](/docs/reference/thread_locks/with_read): Call `f` with a copy of `lock`'s value, read under a shared hold that ends before `f` runs.
- [`try_read`](/docs/reference/thread_locks/try_read): `with_read`, or `Err(LockError::WouldBlock)` when a writer holds `lock`.
- [`with_write`](/docs/reference/thread_locks/with_write): Hold `lock` exclusive, call `f` with its value, keep the first value `f` returns and return the second.
- [`try_write`](/docs/reference/thread_locks/try_write): `with_write`, or `Err(LockError::WouldBlock)` when any holds `lock`.
