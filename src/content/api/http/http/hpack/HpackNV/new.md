---
slug: "http/http/hpack/HpackNV/new"
package: "http"
title: "HpackNV::new"
description: "A cursor from its parts."
module: "http::hpack"
kind: "static method"
name: "new"
parent: "HpackNV"
signature: "pub static fn new(string name, string value, int next) -> HpackNV"
import: "use http::hpack::{HpackNV};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/hpack.coil#L55"
order: 0
---

A cursor from its parts.

## Parameters

| Name | Type |
|------|------|
| `name` | `string` |
| `value` | `string` |
| `next` | `int` |

## Returns

`HpackNV`

## See also

- [`HpackNV`](/packages/http/reference/http/hpack/HpackNV): A decoded literal header field (name and value) and the offset just past it.
