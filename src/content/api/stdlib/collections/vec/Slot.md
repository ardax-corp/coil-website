---
slug: "stdlib/collections/vec/Slot"
package: "stdlib"
title: "Slot"
description: "One element's place in a Vec, from VecSlots::slot: a view that borrows the vector, so set and update write the vector itself."
module: "collections::vec"
kind: "class"
name: "Slot"
signature: "view class Slot<T>"
import: "use collections::vec::{Slot};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/vec.coil#L521"
order: 5
---

One element's place in a [`Vec`](/docs/reference/prelude/Vec), from [`VecSlots::slot`](/packages/stdlib/reference/collections/vec/VecSlots/slot): a view that borrows the vector, so [`set`](/packages/stdlib/reference/collections/vec/Slot/set) and [`update`](/packages/stdlib/reference/collections/vec/Slot/update) write the vector itself.

A slot is a view: use it in the expression that makes it, or keep it in
a local while nothing else uses the vector.

## Methods

| Name | Description |
|------|-------------|
| [`index`](/packages/stdlib/reference/collections/vec/Slot) | The index this slot is for. |
| [`get`](/packages/stdlib/reference/collections/vec/Slot/get) | The element in the slot. |
| [`set`](/packages/stdlib/reference/collections/vec/Slot/set) | Stores `v` in the slot. |
| [`update`](/packages/stdlib/reference/collections/vec/Slot/update) | Replaces the element `x` in the slot with `f(x)`. |

## Examples

```coil
use collections::vec::{VecSlots};
use tests::assert;
let xs: Vec<int> = [1, 2, 3];
let _ = xs.slot(1).update(fn (int x) => x * 10).update(fn (int x) => x + 1);
assert!(xs[1] == 21);
```

## See also

- [`Vec`](/docs/reference/prelude/Vec)
- [`VecSlots::slot`](/packages/stdlib/reference/collections/vec/VecSlots/slot)
- [`Slot::set`](/packages/stdlib/reference/collections/vec/Slot/set)
- [`Slot::update`](/packages/stdlib/reference/collections/vec/Slot/update)
- [`Partitioned`](/packages/stdlib/reference/collections/vec/Partitioned): Two-bucket result of `partition` (`matched` = pred true, `rest` = pred false).
