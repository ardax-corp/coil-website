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
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/collections/vec.coil#L329"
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
