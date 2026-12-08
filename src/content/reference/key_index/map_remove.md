---
slug: "key_index/map_remove"
title: "map_remove"
description: "Removes slot s; other slots keep their numbers. False when it was not live."
module: "key_index"
kind: "fn"
name: "map_remove"
signature: "fn map_remove(Vec<int> ix, int s) -> bool"
import: "use key_index::{map_remove};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/builtin_docs/key_index.coil#L103"
order: 18
---

Removes slot `s`; other slots keep their numbers. False when it was not live.

## Parameters

| Name | Type |
|------|------|
| `ix` | `Vec<int>` |
| `s` | `int` |

## Returns

`bool`

## See also

- [`table`](/docs/reference/key_index/table): An empty table with room for `n` entries before it grows.
- [`probe`](/docs/reference/key_index/probe): The next live slot whose hash is `h`, in probe order after slot `after` (`-1` starts at the first), or `-1` when there is none.
- [`insert`](/docs/reference/key_index/insert): Adds a slot for a key with hash `h` and returns it.
- [`remove`](/docs/reference/key_index/remove): Marks `slot` removed: `probe` no longer returns it and its `live` flag is 0.
- [`retain`](/docs/reference/key_index/retain): Drops the elements of `v` whose slot is removed, keeping the order of the rest, and returns the new length.
- [`compact`](/docs/reference/key_index/compact): Drops the removed slots and renumbers the rest in order, as `retain` did to the caller's `Vec`s.
- [`clear`](/docs/reference/key_index/clear): Removes every slot.
- [`eq_mode`](/docs/reference/key_index/eq_mode): How `find` may compare keys of `k`'s type: `1` when `==` on it compares words (`int`), `2` when it compares string contents (`string`), `0` otherwise (the caller compares with `probe`).
