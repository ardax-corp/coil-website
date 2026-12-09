---
slug: "key_index/map_compact"
title: "map_compact"
description: "Drops the removed slots and numbers the live ones from 0 in order, after the caller compacted its own Vecs the same way. Returns the live count."
module: "key_index"
kind: "fn"
name: "map_compact"
signature: "fn map_compact(Vec<int> ix) -> int"
import: "use key_index::{map_compact};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/builtin_docs/key_index.coil#L108"
order: 19
---

Drops the removed slots and numbers the live ones from `0` in order, after the caller compacted its own [`Vec`](/docs/reference/prelude/Vec)s the same way. Returns the live count.

## Parameters

| Name | Type |
|------|------|
| `ix` | `Vec<int>` |

## Returns

`int`

## See also

- [`Vec`](/docs/reference/prelude/Vec)
- [`table`](/docs/reference/key_index/table): An empty table with room for `n` entries before it grows.
- [`probe`](/docs/reference/key_index/probe): The next live slot whose hash is `h`, in probe order after slot `after` (`-1` starts at the first), or `-1` when there is none.
- [`insert`](/docs/reference/key_index/insert): Adds a slot for a key with hash `h` and returns it.
- [`remove`](/docs/reference/key_index/remove): Marks `slot` removed: `probe` no longer returns it and its `live` flag is 0.
- [`retain`](/docs/reference/key_index/retain): Drops the elements of `v` whose slot is removed, keeping the order of the rest, and returns the new length.
- [`compact`](/docs/reference/key_index/compact): Drops the removed slots and renumbers the rest in order, as `retain` did to the caller's `Vec`s.
- [`clear`](/docs/reference/key_index/clear): Removes every slot.
