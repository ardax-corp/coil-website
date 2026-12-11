---
slug: "stdlib/collections/map/HashMap/clear"
package: "stdlib"
title: "HashMap::clear"
description: "Removes every entry, keeping the capacity."
module: "collections::map"
kind: "method"
name: "clear"
parent: "HashMap"
signature: "pub fn clear()"
import: "use collections::map::{HashMap};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/map.coil#L169"
order: 5
---

Removes every entry, keeping the capacity.

Called on a `HashMap` value as `value.clear(…)`.

## Contracts

Checked according to `--contracts` (see [Contracts](/docs/language/contracts)).

```coil
ensures self.keys.len() == 0 && self.vals.len() == 0
```

## Examples

```coil
use collections::map::{HashMap};
use tests::assert;
let m: HashMap<int, int> = HashMap::new();
m.insert(1, 10);
m.clear();
assert!(m.is_empty());
assert!(!m.contains(1));
```

## See also

- [`HashMap`](/packages/stdlib/reference/collections/map/HashMap): A hash map from keys of type `K` to values of type `V`.
- [`HashMap::with_capacity`](/packages/stdlib/reference/collections/map/HashMap/with_capacity): Creates an empty map with room for `cap` entries before it grows.
- [`HashMap::new`](/packages/stdlib/reference/collections/map/HashMap/new): Creates an empty map.
- [`HashMap::len`](/packages/stdlib/reference/collections/map/HashMap/len): Returns the number of entries.
- [`HashMap::is_empty`](/packages/stdlib/reference/collections/map/HashMap/is_empty): Returns `true` when the map has no entries.
- [`HashMap::capacity`](/packages/stdlib/reference/collections/map/HashMap/capacity): Returns how many entries the map holds before it grows.
- [`HashMap::keys`](/packages/stdlib/reference/collections/map/HashMap/keys): Returns the keys, in insertion order.
- [`HashMap::values`](/packages/stdlib/reference/collections/map/HashMap/values): Returns the values, in the insertion order of their keys.
