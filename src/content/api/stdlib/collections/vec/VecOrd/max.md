---
slug: "stdlib/collections/vec/VecOrd/max"
package: "stdlib"
title: "VecOrd::max"
description: "Returns the largest element (the first of equal ones), or None when xs is empty."
module: "collections::vec"
kind: "method"
name: "max"
parent: "VecOrd"
signature: "fn max(V xs) -> Option<Item>"
import: "use collections::vec::{VecOrd};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/collections/vec.coil#L399"
order: 1
---

Returns the largest element (the first of equal ones), or `None` when `xs` is empty.

## Parameters

| Name | Type |
|------|------|
| `xs` | `V` |

## Returns

`Option<Item>`

## See also

- [`VecOrd`](/packages/stdlib/reference/collections/vec/VecOrd): Methods on a `Vec<T>` whose elements are [`Ord`].
- [`VecOrd::min`](/packages/stdlib/reference/collections/vec/VecOrd/min): Returns the smallest element (the first of equal ones), or `None` when `xs` is empty.
- [`VecOrd::binary_search`](/packages/stdlib/reference/collections/vec/VecOrd/binary_search): Finds `needle` in the ascending vector `xs` by halving, and returns an index holding it.
