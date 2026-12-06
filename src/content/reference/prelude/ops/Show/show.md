---
slug: "prelude/ops/Show/show"
title: "Show::show"
description: "Returns the display form of value."
module: "prelude::ops"
kind: "method"
name: "show"
parent: "Show"
signature: "fn show(readonly T value) -> string"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/f12f64f8e623e065e1534846922c191a5991135f/compiler/src/builtin_docs/prelude/ops.coil#L667"
order: 0
---

Returns the display form of `value`.

## Parameters

| Name | Type |
|------|------|
| `value` | `readonly T` |

## Returns

`string`

## See also

- [`Show`](/docs/reference/prelude/ops/Show): Conversion to a display string, used by the `%v` format specifier.
