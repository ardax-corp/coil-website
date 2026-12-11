---
slug: "stdlib/collections/map/Entry/and_modify"
package: "stdlib"
title: "Entry::and_modify"
description: "Replaces the value old stored under the key with f(old) when the map has an entry for it; a missing key stays missing. Returns the entry, so or_insert can follow."
module: "collections::map"
kind: "method"
name: "and_modify"
parent: "Entry"
signature: "pub fn and_modify(V -> V f) -> Entry<K, V>"
import: "use collections::map::{Entry};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L636"
order: 6
---

Replaces the value `old` stored under the key with `f(old)` when the map has an entry for it; a missing key stays missing. Returns the entry, so [`or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert) can follow.

Called on a `Entry` value as `value.and_modify(…)`.

## Parameters

| Name | Type |
|------|------|
| `f` | `V -> V` |

## Returns

`Entry<K, V>`

## Examples

```coil
use collections::map::{HashMap};
use tests::assert;
let m: HashMap<string, int> = HashMap::new();
for w in ["a", "b", "a"] {
    let _ = m.entry(w).and_modify(fn (int n) => n + 1).or_insert(1);
}
assert!(m.get_or("a", 0) == 2 && m.get_or("b", 0) == 1);
```

## See also

- [`Entry::or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert)
- [`Entry`](/packages/stdlib/reference/collections/map/Entry): One key's place in a `HashMap`, from `HashMap::entry`: a view that borrows the map, so its methods write the map itself.
- [`Entry::key`](/packages/stdlib/reference/collections/map/Entry/key): The key this entry is for.
- [`Entry::exists`](/packages/stdlib/reference/collections/map/Entry/exists): Whether the map has an entry for the key.
- [`Entry::get_or`](/packages/stdlib/reference/collections/map/Entry/get_or): The value stored under the key, or `fallback` when there is none.
- [`Entry::or_insert_with`](/packages/stdlib/reference/collections/map/Entry/or_insert_with): Returns the value stored under the key, storing `make()` there first when the map has no entry for it.
- [`Entry::and_update`](/packages/stdlib/reference/collections/map/Entry/and_update): Replaces the value stored under the key with `v` when the map has an entry for it; a missing key stays missing.
