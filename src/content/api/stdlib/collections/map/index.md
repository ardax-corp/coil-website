---
slug: "stdlib/collections/map/index"
package: "stdlib"
title: "collections::map"
description: "HashMap: a hash map from keys to values."
module: "collections::map"
kind: "module"
name: "collections::map"
origin: "stdlib"
auto: false
order: 9
---

Keys need [`Eq`](/docs/reference/prelude/ops/Eq) and `Hash`. For keys in sorted order, use [`TreeMap`](/packages/stdlib/reference/collections/tree/TreeMap).

Part of [coil-stdlib](/packages/stdlib), not the compiler. spool projects declare it as their `stdlib` dependency (`spool new` adds it); with plain `coil`, pass `--root` with the `src` of a coil-stdlib checkout.

Import what you use (`use path::*` is not allowed):

```coil
use collections::map::{Pair, HashMap};
```

## Types

| Name | Description |
|------|-------------|
| [`Pair`](/packages/stdlib/reference/collections/map/Pair) | One key-value pair, as [`HashMap`](/packages/stdlib/reference/collections/map/HashMap) iteration yields it. |
| [`HashMap`](/packages/stdlib/reference/collections/map/HashMap) | A hash map from keys of type `K` to values of type `V`. |
| [`Entry`](/packages/stdlib/reference/collections/map/Entry) | One key's place in a [`HashMap`](/packages/stdlib/reference/collections/map/HashMap), from [`HashMap::entry`](/packages/stdlib/reference/collections/map/HashMap/entry): a view that borrows the map, so its methods write the map itself. |
| [`HashMapIter`](/packages/stdlib/reference/collections/map/HashMapIter) | An iterator over the entries of a [`HashMap`](/packages/stdlib/reference/collections/map/HashMap), from [`HashMap::iter`](/packages/stdlib/reference/collections/map/HashMap/iter). |
