---
slug: "http/http/stream/BodyStream/start"
package: "http"
title: "BodyStream::start"
description: "Wraps c, whose head was just read, for reading the body that follows. body_len is the framing header_block_body_len found: the length, 999998 for chunked, 999999 for none given. no_body is for HEAD requests and 1xx / 204 / 304 answers."
module: "http::stream"
kind: "static method"
name: "start"
parent: "BodyStream"
signature: "pub static fn start( int status, Vec<string> names, Vec<string> values, string url, HttpConn c, int body_len, bool no_body, ) -> BodyStream"
import: "use http::stream::{BodyStream};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/stream.coil#L77"
order: 0
---

Wraps `c`, whose head was just read, for reading the body that follows. `body_len` is the framing `header_block_body_len` found: the length, 999998 for chunked, 999999 for none given. `no_body` is for HEAD requests and 1xx / 204 / 304 answers.

## Parameters

| Name | Type |
|------|------|
| `status` | `int` |
| `names` | `Vec<string>` |
| `values` | `Vec<string>` |
| `url` | `string` |
| `c` | `HttpConn` |
| `body_len` | `int` |
| `no_body` | `bool` |

## Returns

`BodyStream`

## See also

- [`BodyStream`](/packages/http/reference/http/stream/BodyStream): An HTTP/1.1 response whose body is read piece by piece.
- [`BodyStream::header`](/packages/http/reference/http/stream/BodyStream/header): The value of the first header field named `name` (any case), or `""`.
- [`BodyStream::content_length`](/packages/http/reference/http/stream/BodyStream/content_length): The body length from `Content-Length`, or -1 when the body is chunked or runs until the connection closes.
- [`BodyStream::read`](/packages/http/reference/http/stream/BodyStream/read): Reads the next piece of the body into the front of `buf` and returns its length: at least 1 byte while there is more, 0 at the end.
- [`BodyStream::read_all`](/packages/http/reference/http/stream/BodyStream/read_all): Reads the rest of the body and returns it; for small bodies.
- [`BodyStream::finished`](/packages/http/reference/http/stream/BodyStream/finished): Whether the whole body has been read.
- [`BodyStream::close`](/packages/http/reference/http/stream/BodyStream/close): Closes the connection.
