---
slug: "key_index/word_mode"
title: "word_mode"
description: "How map_put may store values of v's type: 1 a number word, 2 one object word, 0 otherwise. The compiler turns the call into that constant wherever the type is known, as with eq_mode."
module: "key_index"
kind: "fn"
name: "word_mode"
signature: "fn word_mode<V>(V v) -> int"
import: "use key_index::{word_mode};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/f12f64f8e623e065e1534846922c191a5991135f/compiler/src/builtin_docs/key_index.coil#L84"
order: 13
---

How [`map_put`](/docs/reference/key_index/map_put) may store values of `v`'s type: `1` a number word, `2` one object word, `0` otherwise. The compiler turns the call into that constant wherever the type is known, as with [`eq_mode`](/docs/reference/key_index/eq_mode).

## Parameters

| Name | Type |
|------|------|
| `v` | `V` |

## Returns

`int`

## See also

- [`key_index::map_put`](/docs/reference/key_index/map_put)
- [`key_index::eq_mode`](/docs/reference/key_index/eq_mode)
- [`table`](/docs/reference/key_index/table): An empty table with room for `n` entries before it grows.
- [`probe`](/docs/reference/key_index/probe): The next live slot whose hash is `h`, in probe order after slot `after` (`-1` starts at the first), or `-1` when there is none.
- [`insert`](/docs/reference/key_index/insert): Adds a slot for a key with hash `h` and returns it.
- [`remove`](/docs/reference/key_index/remove): Marks `slot` removed: `probe` no longer returns it and its `live` flag is 0.
- [`retain`](/docs/reference/key_index/retain): Drops the elements of `v` whose slot is removed, keeping the order of the rest, and returns the new length.
- [`compact`](/docs/reference/key_index/compact): Drops the removed slots and renumbers the rest in order, as `retain` did to the caller's `Vec`s.
