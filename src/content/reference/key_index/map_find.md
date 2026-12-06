---
slug: "key_index/map_find"
title: "map_find"
description: "The slot whose key in keys equals k (hash h), or -1. mode is what eq_mode(k) gave; with mode 0 it finds nothing (use map_probe)."
module: "key_index"
kind: "fn"
name: "map_find"
signature: "fn map_find<K>(Vec<int> ix, Vec<K> keys, int h, K k, int mode) -> int"
import: "use key_index::{map_find};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/f12f64f8e623e065e1534846922c191a5991135f/compiler/src/builtin_docs/key_index.coil#L66"
order: 10
---

The slot whose key in `keys` equals `k` (hash `h`), or `-1`. `mode` is what `eq_mode(k)` gave; with mode `0` it finds nothing (use [`map_probe`](/docs/reference/key_index/map_probe)).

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

- [`key_index::map_probe`](/docs/reference/key_index/map_probe)
- [`table`](/docs/reference/key_index/table): An empty table with room for `n` entries before it grows.
- [`probe`](/docs/reference/key_index/probe): The next live slot whose hash is `h`, in probe order after slot `after` (`-1` starts at the first), or `-1` when there is none.
- [`insert`](/docs/reference/key_index/insert): Adds a slot for a key with hash `h` and returns it.
- [`remove`](/docs/reference/key_index/remove): Marks `slot` removed: `probe` no longer returns it and its `live` flag is 0.
- [`retain`](/docs/reference/key_index/retain): Drops the elements of `v` whose slot is removed, keeping the order of the rest, and returns the new length.
- [`compact`](/docs/reference/key_index/compact): Drops the removed slots and renumbers the rest in order, as `retain` did to the caller's `Vec`s.
- [`clear`](/docs/reference/key_index/clear): Removes every slot.
