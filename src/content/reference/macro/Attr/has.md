---
slug: "macro/Attr/has"
title: "Attr::has"
description: "True when the attribute has an argument named key, or a bare key."
module: "macro"
kind: "method"
name: "has"
parent: "Attr"
signature: "pub fn has(string key) -> bool"
import: "use macro::{Attr};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/4e370ed3dd0e02bcb83aa7eb4642ca32b528a65f/compiler/src/prelude/macro.coil#L279"
order: 1
---

True when the attribute has an argument named `key`, or a bare `key`.

Called on a `Attr` value as `value.has(…)`.

## Parameters

| Name | Type |
|------|------|
| `key` | `string` |

## Returns

`bool`

## See also

- [`Attr`](/docs/reference/macro/Attr): `#[name(args)]` on a declaration, field or variant.
- [`Attr::src`](/docs/reference/macro/Attr/src): The attribute as written: `#[name(key = "v", 2)]`.
- [`Attr::arg`](/docs/reference/macro/Attr/arg): Value of the `key = value` argument, or `fallback`.
