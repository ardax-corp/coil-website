---
slug: "stdlib/collections/map/HashMapIter"
package: "stdlib"
title: "HashMapIter"
description: "An iterator over the entries of a HashMap, from HashMap::iter."
module: "collections::map"
kind: "class"
name: "HashMapIter"
signature: "class HashMapIter<K, V>"
import: "use collections::map::{HashMapIter};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L92"
order: 3
---

An iterator over the entries of a [`HashMap`](/packages/stdlib/reference/collections/map/HashMap), from [`HashMap::iter`](/packages/stdlib/reference/collections/map/HashMap/iter).

## Methods

| Name | Description |
|------|-------------|
| [`next`](/packages/stdlib/reference/collections/map/HashMapIter/next) | Returns the next entry, or `None` after the last one. |

## Trait implementations

- [`Iterator`](/docs/reference/prelude/Iterator) for `HashMapIter<K, V>`

## See also

- [`collections::map::HashMap`](/packages/stdlib/reference/collections/map/HashMap)
- [`HashMap::iter`](/packages/stdlib/reference/collections/map/HashMap/iter)
- [`Pair`](/packages/stdlib/reference/collections/map/Pair): One key-value pair, as `HashMap` iteration yields it.
- [`Entry`](/packages/stdlib/reference/collections/map/Entry): One key's place in a `HashMap`, from `HashMap::entry`: a view that borrows the map, so its methods write the map itself.
