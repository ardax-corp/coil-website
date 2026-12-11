---
slug: "stdlib/collections/map/Pair"
package: "stdlib"
title: "Pair"
description: "One key-value pair, as HashMap iteration yields it."
module: "collections::map"
kind: "class"
name: "Pair"
signature: "class Pair<K, V>"
import: "use collections::map::{Pair};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L7"
order: 0
---

One key-value pair, as [`HashMap`](/packages/stdlib/reference/collections/map/HashMap) iteration yields it.

## Fields

| Field | Type | Description |
|-------|------|-------------|
| `key` | `K` | The key. |
| `value` | `V` | The value stored under `key`. |

## See also

- [`collections::map::HashMap`](/packages/stdlib/reference/collections/map/HashMap)
- [`Entry`](/packages/stdlib/reference/collections/map/Entry): One key's place in a `HashMap`, from `HashMap::entry`: a view that borrows the map, so its methods write the map itself.
- [`HashMapIter`](/packages/stdlib/reference/collections/map/HashMapIter): An iterator over the entries of a `HashMap`, from `HashMap::iter`.
