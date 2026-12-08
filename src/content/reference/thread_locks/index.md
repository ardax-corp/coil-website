---
slug: "thread_locks/index"
title: "thread_locks"
description: "The thread_locks module."
module: "thread_locks"
kind: "module"
name: "thread_locks"
origin: "embedded"
auto: false
order: 26
---

Written in Coil and shipped inside the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use thread_locks::{Shared, Atomic};
```

## Types

| Name | Description |
|------|-------------|
| [`Shared`](/docs/reference/thread_locks/Shared) | One value that any number of threads read at once, in place. |
| [`Atomic`](/docs/reference/thread_locks/Atomic) | An [`int`](/docs/reference/types/int) that any number of threads read and write in place, with sequentially consistent ordering. |
| [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer) | A fixed number of [`int`](/docs/reference/types/int), [`float`](/docs/reference/types/float), `float32` or [`byte`](/docs/reference/types/byte) elements that any number of threads read and write in place. |

## Traits

| Name | Description |
|------|-------------|
| [`BufferElement`](/docs/reference/thread_locks/BufferElement) | An element type of a [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer): [`int`](/docs/reference/types/int), [`float`](/docs/reference/types/float), `float32` or [`byte`](/docs/reference/types/byte). |

## Functions

| Name | Description |
|------|-------------|
| [`out_of_range`](/docs/reference/thread_locks/out_of_range) | The panic of a [`SharedBuffer`](/docs/reference/thread_locks/SharedBuffer) index out of range, out of line. |
| [`with_lock`](/docs/reference/thread_locks/with_lock) | Lock `m`, call `f` with its value, keep the first value `f` returns and return the second. |
| [`with_read`](/docs/reference/thread_locks/with_read) | Call `f` with a copy of `lock`'s value, read under a shared hold that ends before `f` runs. |
| [`try_read`](/docs/reference/thread_locks/try_read) | [`with_read`](/docs/reference/thread_locks/with_read), or `Err(LockError::WouldBlock)` when a writer holds `lock`. |
| [`with_write`](/docs/reference/thread_locks/with_write) | Hold `lock` exclusive, call `f` with its value, keep the first value `f` returns and return the second. |
| [`try_write`](/docs/reference/thread_locks/try_write) | [`with_write`](/docs/reference/thread_locks/with_write), or `Err(LockError::WouldBlock)` when any holds `lock`. |
