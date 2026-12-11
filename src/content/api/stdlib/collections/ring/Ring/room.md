---
slug: "stdlib/collections/ring/Ring/room"
package: "stdlib"
title: "Ring::room"
description: "Room for how many more values."
module: "collections::ring"
kind: "method"
name: "room"
parent: "Ring"
signature: "pub fn room() -> int"
import: "use collections::ring::{Ring};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/ring.coil#L65"
order: 4
---

Room for how many more values.

Called on a `Ring` value as `value.room(…)`.

## Returns

`int`

## See also

- [`Ring`](/packages/stdlib/reference/collections/ring/Ring): A fixed-size queue that one thread writes and another reads without a lock, a wait or an allocation: the hand-off between a game thread and a realtime audio callback, say.
- [`Ring::new`](/packages/stdlib/reference/collections/ring/Ring/new): An empty ring that holds up to `capacity` values (at least 1).
- [`Ring::capacity`](/packages/stdlib/reference/collections/ring/Ring/capacity): How many values the ring holds when full.
- [`Ring::len`](/packages/stdlib/reference/collections/ring/Ring/len): How many values are waiting.
- [`Ring::is_empty`](/packages/stdlib/reference/collections/ring/Ring/is_empty): Whether no value is waiting.
- [`Ring::push`](/packages/stdlib/reference/collections/ring/Ring/push): Add `value` at the back; `false`, and nothing added, when full.
- [`Ring::pop`](/packages/stdlib/reference/collections/ring/Ring/pop): Take the value at the front, or `None` when empty.
- [`Ring::push_from`](/packages/stdlib/reference/collections/ring/Ring/push_from): Push values of `src` from `from` on until it ends or the ring is full; how many were pushed.
