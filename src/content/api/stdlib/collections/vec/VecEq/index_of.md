---
slug: "stdlib/collections/vec/VecEq/index_of"
package: "stdlib"
title: "VecEq::index_of"
description: "Returns the index of the first needle in xs, or None."
module: "collections::vec"
kind: "method"
name: "index_of"
parent: "VecEq"
signature: "fn index_of(V xs, Item needle) -> Option<int>"
import: "use collections::vec::{VecEq};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/collections/vec.coil#L329"
order: 1
---

Returns the index of the first `needle` in `xs`, or `None`.

## Parameters

| Name | Type |
|------|------|
| `xs` | `V` |
| `needle` | `Item` |

## Returns

`Option<int>`

## See also

- [`VecEq`](/packages/stdlib/reference/collections/vec/VecEq): Methods on a `Vec<T>` whose elements are [`Eq`].
- [`VecEq::contains`](/packages/stdlib/reference/collections/vec/VecEq/contains): Returns `true` when `needle` is in `xs`.
- [`VecEq::dedup`](/packages/stdlib/reference/collections/vec/VecEq/dedup): Returns `xs` with runs of equal neighbours collapsed to one value.
