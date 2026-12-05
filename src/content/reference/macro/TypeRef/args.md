---
slug: "macro/TypeRef/args"
title: "TypeRef::args"
description: "Generic arguments, e.g. [string, int]."
module: "macro"
kind: "method"
name: "args"
parent: "TypeRef"
signature: "pub fn args() -> Vec<TypeRef>"
import: "use macro::{TypeRef};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/3e90ab2216c25b36da2c1bb000eb67fb4054824d/compiler/src/prelude/macro.coil#L232"
order: 3
---

Generic arguments, e.g. `[string, int]`.

Called on a `TypeRef` value as `value.args(…)`.

## Returns

`Vec<TypeRef>`

## See also

- [`TypeRef`](/docs/reference/macro/TypeRef): A type annotation as written (not resolved): `Vec<int>`, `json::Value`.
- [`TypeRef::str`](/docs/reference/macro/TypeRef/str): The whole annotation, e.g.
- [`TypeRef::src`](/docs/reference/macro/TypeRef/src)
- [`TypeRef::head`](/docs/reference/macro/TypeRef/head): The type constructor, e.g.
