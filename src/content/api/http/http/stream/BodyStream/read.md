---
slug: "http/http/stream/BodyStream/read"
package: "http"
title: "BodyStream::read"
description: "Reads the next piece of the body into the front of buf and returns its length: at least 1 byte while there is more, 0 at the end. Waits for the socket (other tasks run meanwhile; wrap it in task::timeout for a deadline). A peer that closes before a framed body is complete fails with Protocol."
module: "http::stream"
kind: "method"
name: "read"
parent: "BodyStream"
signature: "pub fn read(Vec<byte> buf) -> Result<int, HttpError>"
import: "use http::stream::{BodyStream};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/stream.coil#L141"
order: 3
---

Reads the next piece of the body into the front of `buf` and returns its length: at least 1 byte while there is more, 0 at the end. Waits for the socket (other tasks run meanwhile; wrap it in [`task::timeout`](/docs/reference/task/timeout) for a deadline). A peer that closes before a framed body is complete fails with `Protocol`.

Called on a `BodyStream` value as `value.read(…)`.

## Parameters

| Name | Type |
|------|------|
| `buf` | `Vec<byte>` |

## Returns

`Result<int, HttpError>`

## See also

- [`task::timeout`](/docs/reference/task/timeout)
- [`BodyStream`](/packages/http/reference/http/stream/BodyStream): An HTTP/1.1 response whose body is read piece by piece.
- [`BodyStream::start`](/packages/http/reference/http/stream/BodyStream/start): Wraps `c`, whose head was just read, for reading the body that follows.
- [`BodyStream::header`](/packages/http/reference/http/stream/BodyStream/header): The value of the first header field named `name` (any case), or `""`.
- [`BodyStream::content_length`](/packages/http/reference/http/stream/BodyStream/content_length): The body length from `Content-Length`, or -1 when the body is chunked or runs until the connection closes.
- [`BodyStream::read_all`](/packages/http/reference/http/stream/BodyStream/read_all): Reads the rest of the body and returns it; for small bodies.
- [`BodyStream::finished`](/packages/http/reference/http/stream/BodyStream/finished): Whether the whole body has been read.
- [`BodyStream::close`](/packages/http/reference/http/stream/BodyStream/close): Closes the connection.
