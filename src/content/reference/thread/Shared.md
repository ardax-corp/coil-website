---
slug: "thread/Shared"
title: "Shared"
description: "One value that any number of threads read at once, in place, made by Shared::new."
module: "thread"
kind: "class"
name: "Shared"
signature: "class Shared<T>"
import: "use thread::{Shared};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/3e90ab2216c25b36da2c1bb000eb67fb4054824d/compiler/src/builtin_docs/thread.coil#L159"
order: 5
---

One value that any number of threads read at once, in place, made by [`Shared::new`](/docs/reference/thread/Shared/new).

[`Shared::new`](/docs/reference/thread/Shared/new) copies the value once into memory every thread can read.
The handle crosses [`spawn`](/docs/reference/thread/spawn) (as an argument or a `use` capture) and
channels as one word, so no thread copies the value again, however large
it is. `T` must be `Sync`: a stream, a function or a mutable `shared`
class cannot be shared. The value is read-only from then on: [`get`](/docs/reference/thread/Shared/get) gives
it as `readonly T`. A shared value lives until the program ends.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/docs/reference/thread/Shared/new) | Freeze `value` for every thread to read. |

## Methods

| Name | Description |
|------|-------------|
| [`get`](/docs/reference/thread/Shared/get) | The shared value, read-only. |

## Examples

```coil
use thread::{spawn, join, Shared};
use tests::assert;
let names: Vec<string> = ["ada", "grace", "edsger"];
let table = Shared::new(names);
let t = match spawn(fn (int i) use (table) => table.get()[i].len(), 1) {
    Result::Ok(t) => t,
    Result::Err(_) => panic "spawn failed",
};
assert!((join(t).ok() ?? 0) == 5);
assert!(table.get()[0] == "ada");
```

## See also

- [`Shared::new`](/docs/reference/thread/Shared/new)
- [`thread::spawn`](/docs/reference/thread/spawn)
- [`Shared::get`](/docs/reference/thread/Shared/get)
- [`Thread`](/docs/reference/thread/Thread): A handle to a function running on another OS thread, from `spawn`.
- [`Sender`](/docs/reference/thread/Sender): The sending half of a channel made by `channel`.
- [`Receiver`](/docs/reference/thread/Receiver): The receiving half of a channel made by `channel`.
- [`Mutex`](/docs/reference/thread/Mutex): A mutual-exclusion lock that owns a value, made by `mutex`.
- [`RwLock`](/docs/reference/thread/RwLock): A readers-writer lock that owns a value, made by `rwlock`.
