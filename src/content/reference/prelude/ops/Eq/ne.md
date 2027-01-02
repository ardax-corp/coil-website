---
slug: "prelude/ops/Eq/ne"
title: "Eq::ne"
description: "Returns true when a and b are not equal. Defaults to !(a == b)."
module: "prelude::ops"
kind: "method"
name: "ne"
parent: "Eq"
signature: "fn ne(T a, T b) -> bool"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/4e370ed3dd0e02bcb83aa7eb4642ca32b528a65f/compiler/src/builtin_docs/prelude/ops.coil#L485"
order: 1
---

Returns `true` when `a` and `b` are not equal. Defaults to `!(a == b)`.

## Parameters

| Name | Type |
|------|------|
| `a` | `T` |
| `b` | `T` |

## Returns

`bool`

## See also

- [`Eq`](/docs/reference/prelude/ops/Eq): The equality operators `==` and `!=`.
- [`Eq::eq`](/docs/reference/prelude/ops/Eq/eq): Returns `true` when `a` and `b` are equal.
