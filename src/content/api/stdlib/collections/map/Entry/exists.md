---
slug: "stdlib/collections/map/Entry/exists"
package: "stdlib"
title: "Entry::exists"
description: "Whether the map has an entry for the key."
module: "collections::map"
kind: "method"
name: "exists"
parent: "Entry"
signature: "pub fn exists() -> bool"
import: "use collections::map::{Entry};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L547"
order: 1
---

Whether the map has an entry for the key.

Called on a `Entry` value as `value.exists(…)`.

## Returns

`bool`

## See also

- [`Entry`](/packages/stdlib/reference/collections/map/Entry): One key's place in a `HashMap`, from `HashMap::entry`: a view that borrows the map, so its methods write the map itself.
- [`Entry::key`](/packages/stdlib/reference/collections/map/Entry/key): The key this entry is for.
- [`Entry::get_or`](/packages/stdlib/reference/collections/map/Entry/get_or): The value stored under the key, or `fallback` when there is none.
- [`Entry::or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert): Returns the value stored under the key, storing `v` there first when the map has no entry for it.
- [`Entry::or_insert_with`](/packages/stdlib/reference/collections/map/Entry/or_insert_with): Returns the value stored under the key, storing `make()` there first when the map has no entry for it.
- [`Entry::and_update`](/packages/stdlib/reference/collections/map/Entry/and_update): Replaces the value stored under the key with `v` when the map has an entry for it; a missing key stays missing.
- [`Entry::and_modify`](/packages/stdlib/reference/collections/map/Entry/and_modify): Replaces the value `old` stored under the key with `f(old)` when the map has an entry for it; a missing key stays missing.
