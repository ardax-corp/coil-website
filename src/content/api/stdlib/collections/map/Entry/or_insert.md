---
slug: "stdlib/collections/map/Entry/or_insert"
package: "stdlib"
title: "Entry::or_insert"
description: "Returns the value stored under the key, storing v there first when the map has no entry for it."
module: "collections::map"
kind: "method"
name: "or_insert"
parent: "Entry"
signature: "pub fn or_insert(V v) -> V"
import: "use collections::map::{Entry};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L571"
order: 3
---

Returns the value stored under the key, storing `v` there first when the map has no entry for it.

Called on a `Entry` value as `value.or_insert(…)`.

## Parameters

| Name | Type |
|------|------|
| `v` | `V` |

## Returns

`V`

## Examples

```coil
use collections::map::{HashMap};
use tests::assert;
let m: HashMap<string, int> = HashMap::new();
assert!(m.entry("a").or_insert(1) == 1);
assert!(m.entry("a").or_insert(2) == 1);
```

## See also

- [`Entry`](/packages/stdlib/reference/collections/map/Entry): One key's place in a `HashMap`, from `HashMap::entry`: a view that borrows the map, so its methods write the map itself.
- [`Entry::key`](/packages/stdlib/reference/collections/map/Entry/key): The key this entry is for.
- [`Entry::exists`](/packages/stdlib/reference/collections/map/Entry/exists): Whether the map has an entry for the key.
- [`Entry::get_or`](/packages/stdlib/reference/collections/map/Entry/get_or): The value stored under the key, or `fallback` when there is none.
- [`Entry::or_insert_with`](/packages/stdlib/reference/collections/map/Entry/or_insert_with): Returns the value stored under the key, storing `make()` there first when the map has no entry for it.
- [`Entry::and_update`](/packages/stdlib/reference/collections/map/Entry/and_update): Replaces the value stored under the key with `v` when the map has an entry for it; a missing key stays missing.
- [`Entry::and_modify`](/packages/stdlib/reference/collections/map/Entry/and_modify): Replaces the value `old` stored under the key with `f(old)` when the map has an entry for it; a missing key stays missing.
