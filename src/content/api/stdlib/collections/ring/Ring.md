---
slug: "stdlib/collections/ring/Ring"
package: "stdlib"
title: "Ring"
description: "A fixed-size queue that one thread writes and another reads without a lock, a wait or an allocation: the hand-off between a game thread and a realtime audio callback, say."
module: "collections::ring"
kind: "class"
name: "Ring"
signature: "class Ring<T: BufferElement>"
import: "use collections::ring::{Ring};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/ring.coil#L29"
order: 0
---

A fixed-size queue that one thread writes and another reads without a lock, a wait or an allocation: the hand-off between a game thread and a realtime audio callback, say.

Values are [`int`](/docs/reference/types/int), [`float`](/docs/reference/types/float) or [`byte`](/docs/reference/types/byte) (`thread::BufferElement`). One
thread may push and one other thread may pop at the same time; two
pushers or two poppers need a lock of their own. [`push`](/packages/stdlib/reference/collections/ring/Ring/push) fails when the
ring is full and [`pop`](/packages/stdlib/reference/collections/ring/Ring/pop) returns `None` when it is empty: neither waits.
The buffer is made once, by [`Ring::new`](/packages/stdlib/reference/collections/ring/Ring/new), and shared by every copy of the
handle (a static read from a callback, a value passed to `spawn`).

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/packages/stdlib/reference/collections/ring/Ring/new) | An empty ring that holds up to `capacity` values (at least 1). |

## Methods

| Name | Description |
|------|-------------|
| [`capacity`](/packages/stdlib/reference/collections/ring/Ring/capacity) | How many values the ring holds when full. |
| [`len`](/packages/stdlib/reference/collections/ring/Ring/len) | How many values are waiting. |
| [`is_empty`](/packages/stdlib/reference/collections/ring/Ring/is_empty) | Whether no value is waiting. |
| [`room`](/packages/stdlib/reference/collections/ring/Ring/room) | Room for how many more values. |
| [`push`](/packages/stdlib/reference/collections/ring/Ring/push) | Add `value` at the back; `false`, and nothing added, when full. |
| [`pop`](/packages/stdlib/reference/collections/ring/Ring/pop) | Take the value at the front, or `None` when empty. |
| [`push_from`](/packages/stdlib/reference/collections/ring/Ring/push_from) | Push values of `src` from `from` on until it ends or the ring is full; how many were pushed. |
| [`pop_into`](/packages/stdlib/reference/collections/ring/Ring/pop_into) | Pop up to `n` values into `dst` from index `at` on (which must hold them); how many were popped. |

## Examples

```coil
use collections::ring::Ring;
use tests::assert;
let r: Ring<float> = Ring::new(4);
assert!(r.push(0.5));
assert!(r.push(0.25));
assert!(r.len() == 2);
assert!((r.pop() ?? 0.0) == 0.5);
assert!((r.pop() ?? 0.0) == 0.25);
assert!(r.pop().is_none());
```

## See also

- [`int`](/docs/reference/types/int)
- [`float`](/docs/reference/types/float)
- [`byte`](/docs/reference/types/byte)
- [`Ring::push`](/packages/stdlib/reference/collections/ring/Ring/push)
- [`Ring::pop`](/packages/stdlib/reference/collections/ring/Ring/pop)
- [`Ring::new`](/packages/stdlib/reference/collections/ring/Ring/new)
