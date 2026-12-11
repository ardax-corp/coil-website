---
slug: "stdlib/collections/map/Entry/get_or"
package: "stdlib"
title: "Entry::get_or"
description: "The value stored under the key, or fallback when there is none."
module: "collections::map"
kind: "method"
name: "get_or"
parent: "Entry"
signature: "pub fn get_or(V fallback) -> V"
import: "use collections::map::{Entry};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L552"
order: 2
---

The value stored under the key, or `fallback` when there is none.

Called on a `Entry` value as `value.get_or(…)`.

## Parameters

| Name | Type |
|------|------|
| `fallback` | `V` |

## Returns

`V`

## See also

- [`Entry`](/packages/stdlib/reference/collections/map/Entry): One key's place in a `HashMap`, from `HashMap::entry`: a view that borrows the map, so its methods write the map itself.
- [`Entry::key`](/packages/stdlib/reference/collections/map/Entry/key): The key this entry is for.
- [`Entry::exists`](/packages/stdlib/reference/collections/map/Entry/exists): Whether the map has an entry for the key.
- [`Entry::or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert): Returns the value stored under the key, storing `v` there first when the map has no entry for it.
- [`Entry::or_insert_with`](/packages/stdlib/reference/collections/map/Entry/or_insert_with): Returns the value stored under the key, storing `make()` there first when the map has no entry for it.
- [`Entry::and_update`](/packages/stdlib/reference/collections/map/Entry/and_update): Replaces the value stored under the key with `v` when the map has an entry for it; a missing key stays missing.
- [`Entry::and_modify`](/packages/stdlib/reference/collections/map/Entry/and_modify): Replaces the value `old` stored under the key with `f(old)` when the map has an entry for it; a missing key stays missing.
