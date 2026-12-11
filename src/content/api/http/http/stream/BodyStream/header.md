---
slug: "http/http/stream/BodyStream/header"
package: "http"
title: "BodyStream::header"
description: "The value of the first header field named name (any case), or \"\"."
module: "http::stream"
kind: "method"
name: "header"
parent: "BodyStream"
signature: "pub fn header(string name) -> string"
import: "use http::stream::{BodyStream};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/stream.coil#L110"
order: 1
---

The value of the first header field named `name` (any case), or `""`.

Called on a `BodyStream` value as `value.header(…)`.

## Parameters

| Name | Type |
|------|------|
| `name` | `string` |

## Returns

`string`

## See also

- [`BodyStream`](/packages/http/reference/http/stream/BodyStream): An HTTP/1.1 response whose body is read piece by piece.
- [`BodyStream::start`](/packages/http/reference/http/stream/BodyStream/start): Wraps `c`, whose head was just read, for reading the body that follows.
- [`BodyStream::content_length`](/packages/http/reference/http/stream/BodyStream/content_length): The body length from `Content-Length`, or -1 when the body is chunked or runs until the connection closes.
- [`BodyStream::read`](/packages/http/reference/http/stream/BodyStream/read): Reads the next piece of the body into the front of `buf` and returns its length: at least 1 byte while there is more, 0 at the end.
- [`BodyStream::read_all`](/packages/http/reference/http/stream/BodyStream/read_all): Reads the rest of the body and returns it; for small bodies.
- [`BodyStream::finished`](/packages/http/reference/http/stream/BodyStream/finished): Whether the whole body has been read.
- [`BodyStream::close`](/packages/http/reference/http/stream/BodyStream/close): Closes the connection.
