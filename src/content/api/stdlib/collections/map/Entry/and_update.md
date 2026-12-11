---
slug: "stdlib/collections/map/Entry/and_update"
package: "stdlib"
title: "Entry::and_update"
description: "Replaces the value stored under the key with v when the map has an entry for it; a missing key stays missing. Returns the entry, so or_insert can follow."
module: "collections::map"
kind: "method"
name: "and_update"
parent: "Entry"
signature: "pub fn and_update(V v) -> Entry<K, V>"
import: "use collections::map::{Entry};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L614"
order: 5
---

Replaces the value stored under the key with `v` when the map has an entry for it; a missing key stays missing. Returns the entry, so [`or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert) can follow.

Called on a `Entry` value as `value.and_update(…)`.

## Parameters

| Name | Type |
|------|------|
| `v` | `V` |

## Returns

`Entry<K, V>`

## Examples

```coil
use collections::map::{HashMap};
use tests::assert;
let m: HashMap<string, int> = HashMap::new();
m.insert("a", 1);
assert!(m.entry("a").and_update(5).or_insert(0) == 5);
assert!(m.entry("b").and_update(5).or_insert(0) == 0);
```

## See also

- [`Entry::or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert)
- [`Entry`](/packages/stdlib/reference/collections/map/Entry): One key's place in a `HashMap`, from `HashMap::entry`: a view that borrows the map, so its methods write the map itself.
- [`Entry::key`](/packages/stdlib/reference/collections/map/Entry/key): The key this entry is for.
- [`Entry::exists`](/packages/stdlib/reference/collections/map/Entry/exists): Whether the map has an entry for the key.
- [`Entry::get_or`](/packages/stdlib/reference/collections/map/Entry/get_or): The value stored under the key, or `fallback` when there is none.
- [`Entry::or_insert_with`](/packages/stdlib/reference/collections/map/Entry/or_insert_with): Returns the value stored under the key, storing `make()` there first when the map has no entry for it.
- [`Entry::and_modify`](/packages/stdlib/reference/collections/map/Entry/and_modify): Replaces the value `old` stored under the key with `f(old)` when the map has an entry for it; a missing key stays missing.
