---
slug: "stdlib/collections/vec/Slot/get"
package: "stdlib"
title: "Slot::get"
description: "The element in the slot."
module: "collections::vec"
kind: "method"
name: "get"
parent: "Slot"
signature: "pub fn get() -> T"
import: "use collections::vec::{Slot};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/vec.coil#L533"
order: 1
---

The element in the slot.

Called on a `Slot` value as `value.get(…)`.

## Returns

`T`

## See also

- [`Slot`](/packages/stdlib/reference/collections/vec/Slot): One element's place in a `Vec`, from `VecSlots::slot`: a view that borrows the vector, so `set` and `update` write the vector itself.
- [`Slot::index`](/packages/stdlib/reference/collections/vec/Slot): The index this slot is for.
- [`Slot::set`](/packages/stdlib/reference/collections/vec/Slot/set): Stores `v` in the slot.
- [`Slot::update`](/packages/stdlib/reference/collections/vec/Slot/update): Replaces the element `x` in the slot with `f(x)`.
