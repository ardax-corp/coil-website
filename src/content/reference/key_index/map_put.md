---
slug: "key_index/map_put"
title: "map_put"
description: "Finds or adds k (hash h) in the map object m, an instance whose first three fields are its table, keys and values. Returns the slot of a key that is there, after replacing its value with v when replace is 1, or -1 - s for a key it added at slot s with value v. mode is what eq_mode(k) gave and vmode what word_mode(v) gave; both must be above 0. A malformed m gets -1 and is not changed."
module: "key_index"
kind: "fn"
name: "map_put"
signature: "fn map_put<M, K, V>(M m, int h, K k, V v, int mode, int vmode, int replace) -> int"
import: "use key_index::{map_put};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/builtin_docs/key_index.coil#L79"
order: 12
---

Finds or adds `k` (hash `h`) in the map object `m`, an instance whose first three fields are its table, keys and values. Returns the slot of a key that is there, after replacing its value with `v` when `replace` is `1`, or `-1 - s` for a key it added at slot `s` with value `v`. `mode` is what `eq_mode(k)` gave and `vmode` what `word_mode(v)` gave; both must be above `0`. A malformed `m` gets `-1` and is not changed.

## Parameters

| Name | Type |
|------|------|
| `m` | `M` |
| `h` | `int` |
| `k` | `K` |
| `v` | `V` |
| `mode` | `int` |
| `vmode` | `int` |
| `replace` | `int` |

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
