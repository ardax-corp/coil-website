---
slug: "stdlib/collections/vec/Slot/update"
package: "stdlib"
title: "Slot::update"
description: "Replaces the element x in the slot with f(x). Returns the slot, so more calls can follow."
module: "collections::vec"
kind: "method"
name: "update"
parent: "Slot"
signature: "pub fn update(T -> T f) -> Slot<T>"
import: "use collections::vec::{Slot};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/vec.coil#L545"
order: 3
---

Replaces the element `x` in the slot with `f(x)`. Returns the slot, so more calls can follow.

Called on a `Slot` value as `value.update(…)`.

## Parameters

| Name | Type |
|------|------|
| `f` | `T -> T` |

## Returns

`Slot<T>`

## See also

- [`Slot`](/packages/stdlib/reference/collections/vec/Slot): One element's place in a `Vec`, from `VecSlots::slot`: a view that borrows the vector, so `set` and `update` write the vector itself.
- [`Slot::index`](/packages/stdlib/reference/collections/vec/Slot): The index this slot is for.
- [`Slot::get`](/packages/stdlib/reference/collections/vec/Slot/get): The element in the slot.
- [`Slot::set`](/packages/stdlib/reference/collections/vec/Slot/set): Stores `v` in the slot.
