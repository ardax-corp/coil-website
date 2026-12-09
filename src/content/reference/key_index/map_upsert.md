---
slug: "key_index/map_upsert"
title: "map_upsert"
description: "The slot of k as map_find gives it; when k is absent, a new slot s (the number of slots so far) is registered for it and -1 - s is returned, and the caller pushes k (and its value) next."
module: "key_index"
kind: "fn"
name: "map_upsert"
signature: "fn map_upsert<K>(Vec<int> ix, Vec<K> keys, int h, K k, int mode) -> int"
import: "use key_index::{map_upsert};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/builtin_docs/key_index.coil#L71"
order: 11
---

The slot of `k` as [`map_find`](/docs/reference/key_index/map_find) gives it; when `k` is absent, a new slot `s` (the number of slots so far) is registered for it and `-1 - s` is returned, and the caller pushes `k` (and its value) next.

## Parameters

| Name | Type |
|------|------|
| `ix` | `Vec<int>` |
| `keys` | `Vec<K>` |
| `h` | `int` |
| `k` | `K` |
| `mode` | `int` |

## Returns

`int`

## See also

- [`key_index::map_find`](/docs/reference/key_index/map_find)
- [`table`](/docs/reference/key_index/table): An empty table with room for `n` entries before it grows.
- [`probe`](/docs/reference/key_index/probe): The next live slot whose hash is `h`, in probe order after slot `after` (`-1` starts at the first), or `-1` when there is none.
- [`insert`](/docs/reference/key_index/insert): Adds a slot for a key with hash `h` and returns it.
- [`remove`](/docs/reference/key_index/remove): Marks `slot` removed: `probe` no longer returns it and its `live` flag is 0.
- [`retain`](/docs/reference/key_index/retain): Drops the elements of `v` whose slot is removed, keeping the order of the rest, and returns the new length.
- [`compact`](/docs/reference/key_index/compact): Drops the removed slots and renumbers the rest in order, as `retain` did to the caller's `Vec`s.
- [`clear`](/docs/reference/key_index/clear): Removes every slot.
