---
slug: "key_index/map_probe"
title: "map_probe"
description: "The next live slot whose hash is h, in probe order after slot after (-1 starts at the first), or -1. The caller checks each candidate's key with ==."
module: "key_index"
kind: "fn"
name: "map_probe"
signature: "fn map_probe(Vec<int> ix, int h, int after) -> int"
import: "use key_index::{map_probe};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/builtin_docs/key_index.coil#L89"
order: 14
---

The next live slot whose hash is `h`, in probe order after slot `after` (`-1` starts at the first), or `-1`. The caller checks each candidate's key with `==`.

## Parameters

| Name | Type |
|------|------|
| `ix` | `Vec<int>` |
| `h` | `int` |
| `after` | `int` |

## Returns

`int`

## See also

- [`table`](/docs/reference/key_index/table): An empty table with room for `n` entries before it grows.
- [`probe`](/docs/reference/key_index/probe): The next live slot whose hash is `h`, in probe order after slot `after` (`-1` starts at the first), or `-1` when there is none.
- [`insert`](/docs/reference/key_index/insert): Adds a slot for a key with hash `h` and returns it.
- [`remove`](/docs/reference/key_index/remove): Marks `slot` removed: `probe` no longer returns it and its `live` flag is 0.
- [`retain`](/docs/reference/key_index/retain): Drops the elements of `v` whose slot is removed, keeping the order of the rest, and returns the new length.
- [`compact`](/docs/reference/key_index/compact): Drops the removed slots and renumbers the rest in order, as `retain` did to the caller's `Vec`s.
- [`clear`](/docs/reference/key_index/clear): Removes every slot.
- [`eq_mode`](/docs/reference/key_index/eq_mode): How `find` may compare keys of `k`'s type: `1` when `==` on it compares words (`int`), `2` when it compares string contents (`string`), `0` otherwise (the caller compares with `probe`).
