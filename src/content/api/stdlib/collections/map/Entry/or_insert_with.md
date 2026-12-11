---
slug: "stdlib/collections/map/Entry/or_insert_with"
package: "stdlib"
title: "Entry::or_insert_with"
description: "Returns the value stored under the key, storing make() there first when the map has no entry for it. make runs only then."
module: "collections::map"
kind: "method"
name: "or_insert_with"
parent: "Entry"
signature: "pub fn or_insert_with(() -> V make) -> V"
import: "use collections::map::{Entry};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L591"
order: 4
---

Returns the value stored under the key, storing `make()` there first when the map has no entry for it. `make` runs only then.

Called on a `Entry` value as `value.or_insert_with(…)`.

## Parameters

| Name | Type |
|------|------|
| `make` | `() -> V` |

## Returns

`V`

## Examples

```coil
use collections::map::{HashMap};
use tests::assert;
let m: HashMap<int, Vec<int>> = HashMap::new();
let v = m.entry(1).or_insert_with(fn () => Vec::new());
assert!(v.len() == 0 && m.contains(1));
```

## See also

- [`Entry`](/packages/stdlib/reference/collections/map/Entry): One key's place in a `HashMap`, from `HashMap::entry`: a view that borrows the map, so its methods write the map itself.
- [`Entry::key`](/packages/stdlib/reference/collections/map/Entry/key): The key this entry is for.
- [`Entry::exists`](/packages/stdlib/reference/collections/map/Entry/exists): Whether the map has an entry for the key.
- [`Entry::get_or`](/packages/stdlib/reference/collections/map/Entry/get_or): The value stored under the key, or `fallback` when there is none.
- [`Entry::or_insert`](/packages/stdlib/reference/collections/map/Entry/or_insert): Returns the value stored under the key, storing `v` there first when the map has no entry for it.
- [`Entry::and_update`](/packages/stdlib/reference/collections/map/Entry/and_update): Replaces the value stored under the key with `v` when the map has an entry for it; a missing key stays missing.
- [`Entry::and_modify`](/packages/stdlib/reference/collections/map/Entry/and_modify): Replaces the value `old` stored under the key with `f(old)` when the map has an entry for it; a missing key stays missing.
