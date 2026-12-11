---
slug: "stdlib/collections/map/Entry"
package: "stdlib"
title: "Entry"
description: "One key's place in a HashMap, from HashMap::entry: a view that borrows the map, so its methods write the map itself. The key is looked up once, when the entry is made; or_insert and and_update then work on that slot."
module: "collections::map"
kind: "class"
name: "Entry"
signature: "view class Entry<K, V>"
import: "use collections::map::{Entry};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L84"
order: 2
---

One key's place in a [`HashMap`](/packages/stdlib/reference/collections/map/HashMap), from [`HashMap::entry`](/packages/stdlib/reference/collections/map/HashMap/entry): a view that borrows the map, so its methods write the map itself. The key is looked up once, when the entry is made; [`or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert) and [`and_update`](/packages/stdlib/reference/collections/map/Entry/and_update) then work on that slot.

An entry is a view: use it in the expression that makes it, or keep it
in a local while nothing else uses the map.

## Methods

| Name | Description |
|------|-------------|
| [`key`](/packages/stdlib/reference/collections/map/Entry/key) | The key this entry is for. |
| [`exists`](/packages/stdlib/reference/collections/map/Entry/exists) | Whether the map has an entry for the key. |
| [`get_or`](/packages/stdlib/reference/collections/map/Entry/get_or) | The value stored under the key, or `fallback` when there is none. |
| [`or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert) | Returns the value stored under the key, storing `v` there first when the map has no entry for it. |
| [`or_insert_with`](/packages/stdlib/reference/collections/map/Entry/or_insert_with) | Returns the value stored under the key, storing `make()` there first when the map has no entry for it. |
| [`and_update`](/packages/stdlib/reference/collections/map/Entry/and_update) | Replaces the value stored under the key with `v` when the map has an entry for it; a missing key stays missing. |
| [`and_modify`](/packages/stdlib/reference/collections/map/Entry/and_modify) | Replaces the value `old` stored under the key with `f(old)` when the map has an entry for it; a missing key stays missing. |

## Examples

```coil
use collections::map::{HashMap};
use tests::assert;
let counts: HashMap<string, int> = HashMap::new();
for w in ["a", "b", "a"] {
    let _ = counts.entry(w).and_modify(fn (int n) => n + 1).or_insert(1);
}
assert!(counts.get_or("a", 0) == 2);
assert!(counts.get_or("b", 0) == 1);
```

## See also

- [`collections::map::HashMap`](/packages/stdlib/reference/collections/map/HashMap)
- [`HashMap::entry`](/packages/stdlib/reference/collections/map/HashMap/entry)
- [`Entry::or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert)
- [`Entry::and_update`](/packages/stdlib/reference/collections/map/Entry/and_update)
- [`Pair`](/packages/stdlib/reference/collections/map/Pair): One key-value pair, as `HashMap` iteration yields it.
- [`HashMapIter`](/packages/stdlib/reference/collections/map/HashMapIter): An iterator over the entries of a `HashMap`, from `HashMap::iter`.
