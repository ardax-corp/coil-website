---
slug: "stdlib/collections/vec/Slot/index"
package: "stdlib"
title: "Slot::index"
description: "The index this slot is for."
module: "collections::vec"
kind: "method"
name: "index"
parent: "Slot"
signature: "pub fn index() -> int"
import: "use collections::vec::{Slot};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/vec.coil#L528"
order: 0
---

The index this slot is for.

Called on a `Slot` value as `value.index(…)`.

## Returns

`int`

## See also

- [`Slot`](/packages/stdlib/reference/collections/vec/Slot): One element's place in a `Vec`, from `VecSlots::slot`: a view that borrows the vector, so `set` and `update` write the vector itself.
- [`Slot::get`](/packages/stdlib/reference/collections/vec/Slot/get): The element in the slot.
- [`Slot::set`](/packages/stdlib/reference/collections/vec/Slot/set): Stores `v` in the slot.
- [`Slot::update`](/packages/stdlib/reference/collections/vec/Slot/update): Replaces the element `x` in the slot with `f(x)`.
