---
slug: "thread/SharedBuffer"
title: "SharedBuffer"
description: "A fixed number of int, float or byte elements that any number of threads read and write in place, made by SharedBuffer::new or SharedBuffer::from."
module: "thread"
kind: "class"
name: "SharedBuffer"
signature: "class SharedBuffer<T>"
import: "use thread::{SharedBuffer};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/f12f64f8e623e065e1534846922c191a5991135f/compiler/src/builtin_docs/thread.coil#L244"
order: 7
---

A fixed number of [`int`](/docs/reference/types/int), [`float`](/docs/reference/types/float) or [`byte`](/docs/reference/types/byte) elements that any number of threads read and write in place, made by [`SharedBuffer::new`](/docs/reference/thread/SharedBuffer/new) or [`SharedBuffer::from`](/docs/reference/thread/SharedBuffer/from).

The handle crosses [`spawn`](/docs/reference/thread/spawn) (as an argument or a `use` capture) and
channels as one word, and every thread sees the same elements: workers
can each fill their own part of one buffer and the spawner reads the
results after [`join`](/docs/reference/thread/join), with no copy. Each element read and write is
atomic but unordered: two threads writing one element at once leave one
of the two values, and a reader sees an old or a new value, never a mix.
Use [`join`](/docs/reference/thread/join) or an [`Atomic`](/docs/reference/thread/Atomic) to order threads. An index out of range
panics. Any element type but [`int`](/docs/reference/types/int), [`float`](/docs/reference/types/float) and [`byte`](/docs/reference/types/byte) is an error.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/docs/reference/thread/SharedBuffer/new) | A buffer of `n` elements, each zero. |
| [`from`](/docs/reference/thread/SharedBuffer/from) | A buffer of `values`' elements. |

## Methods

| Name | Description |
|------|-------------|
| [`len`](/docs/reference/thread/SharedBuffer/len) | The number of elements. |
| [`get`](/docs/reference/thread/SharedBuffer/get) | Element `i`; panics past the end. |
| [`set`](/docs/reference/thread/SharedBuffer/set) | Store `value` at element `i`; panics past the end. |
| [`fill`](/docs/reference/thread/SharedBuffer/fill) | Store `value` in every element. |
| [`to_vec`](/docs/reference/thread/SharedBuffer/to_vec) | A new [`Vec`](/docs/reference/prelude/Vec) of the elements as they are now. |
| [`copy_from`](/docs/reference/thread/SharedBuffer/copy_from) | Store `src`'s elements from element `offset` on; panics when they do not fit. |

## Examples

```coil
use thread::{spawn, join, SharedBuffer};
use tests::assert;
let out: SharedBuffer<float> = SharedBuffer::new(4);
let t = match spawn(fn (int i) use (out) => out.set(i, 2.5), 3) {
    Result::Ok(t) => t,
    Result::Err(_) => panic "spawn failed",
};
let _ = join(t);
assert!(out.get(3) == 2.5);
assert!(out.len() == 4);
```

## See also

- [`int`](/docs/reference/types/int)
- [`float`](/docs/reference/types/float)
- [`byte`](/docs/reference/types/byte)
- [`SharedBuffer::new`](/docs/reference/thread/SharedBuffer/new)
- [`SharedBuffer::from`](/docs/reference/thread/SharedBuffer/from)
- [`thread::spawn`](/docs/reference/thread/spawn)
- [`thread::join`](/docs/reference/thread/join)
- [`thread::Atomic`](/docs/reference/thread/Atomic)
