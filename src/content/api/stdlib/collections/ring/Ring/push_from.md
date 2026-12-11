---
slug: "stdlib/collections/ring/Ring/push_from"
package: "stdlib"
title: "Ring::push_from"
description: "Push values of src from from on until it ends or the ring is full; how many were pushed. Producer thread only."
module: "collections::ring"
kind: "method"
name: "push_from"
parent: "Ring"
signature: "pub fn push_from(Vec<T> src, int from) -> int"
import: "use collections::ring::{Ring};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/ring.coil#L97"
order: 7
---

Push values of `src` from `from` on until it ends or the ring is full; how many were pushed. Producer thread only.

Called on a `Ring` value as `value.push_from(…)`.

## Parameters

| Name | Type |
|------|------|
| `src` | `Vec<T>` |
| `from` | `int` |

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
