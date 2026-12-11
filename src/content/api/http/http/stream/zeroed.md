---
slug: "http/http/stream/zeroed"
package: "http"
title: "zeroed"
description: "A buffer of n zero bytes, for BodyStream::read."
module: "http::stream"
kind: "fn"
name: "zeroed"
signature: "fn zeroed(int n) -> Vec<byte>"
import: "use http::stream::{zeroed};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/stream.coil#L299"
order: 1
---

A buffer of `n` zero bytes, for [`BodyStream::read`](/packages/http/reference/http/stream/BodyStream/read).

## Parameters

| Name | Type |
|------|------|
| `n` | `int` |

## Returns

`Vec<byte>`

## See also

- [`BodyStream::read`](/packages/http/reference/http/stream/BodyStream/read)
