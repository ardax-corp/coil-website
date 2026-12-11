---
slug: "stdlib/collections/ring/Ring/pop_into"
package: "stdlib"
title: "Ring::pop_into"
description: "Pop up to n values into dst from index at on (which must hold them); how many were popped. Consumer thread only."
module: "collections::ring"
kind: "method"
name: "pop_into"
parent: "Ring"
signature: "pub fn pop_into(SharedBuffer<T> dst, int at, int n) -> int"
import: "use collections::ring::{Ring};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/ring.coil#L117"
order: 8
---

Pop up to `n` values into `dst` from index `at` on (which must hold them); how many were popped. Consumer thread only.

Called on a `Ring` value as `value.pop_into(…)`.

## Parameters

| Name | Type |
|------|------|
| `dst` | `SharedBuffer<T>` |
| `at` | `int` |
| `n` | `int` |

## Returns

`int`

## See also

- [`Ring`](/packages/stdlib/reference/collections/ring/Ring): A fixed-size queue that one thread writes and another reads without a lock, a wait or an allocation: the hand-off between a game thread and a realtime audio callback, say.
- [`Ring::new`](/packages/stdlib/reference/collections/ring/Ring/new): An empty ring that holds up to `capacity` values (at least 1).
- [`Ring::capacity`](/packages/stdlib/reference/collections/ring/Ring/capacity): How many values the ring holds when full.
- [`Ring::len`](/packages/stdlib/reference/collections/ring/Ring/len): How many values are waiting.
- [`Ring::is_empty`](/packages/stdlib/reference/collections/ring/Ring/is_empty): Whether no value is waiting.
- [`Ring::room`](/packages/stdlib/reference/collections/ring/Ring/room): Room for how many more values.
- [`Ring::push`](/packages/stdlib/reference/collections/ring/Ring/push): Add `value` at the back; `false`, and nothing added, when full.
- [`Ring::pop`](/packages/stdlib/reference/collections/ring/Ring/pop): Take the value at the front, or `None` when empty.
