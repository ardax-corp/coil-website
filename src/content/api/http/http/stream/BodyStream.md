---
slug: "http/http/stream/BodyStream"
package: "http"
title: "BodyStream"
description: "An HTTP/1.1 response whose body is read piece by piece."
module: "http::stream"
kind: "class"
name: "BodyStream"
signature: "class BodyStream"
import: "use http::stream::{BodyStream};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/stream.coil#L53"
order: 0
---

An HTTP/1.1 response whose body is read piece by piece.

`Client::open` returns one once the status line and header fields are in;
[`read`](/packages/http/reference/http/stream/BodyStream/read) then hands out the body as it arrives, decoded from chunked
transfer encoding when the server used it. The connection is the
stream's own (never pooled) and [`close`](/packages/http/reference/http/stream/BodyStream/close) closes it.

## Fields

| Field | Type | Description |
|-------|------|-------------|
| `status` | `int` | The response status code. |
| `header_names` | `Vec<string>` | Response header names, in arrival order. |
| `header_values` | `Vec<string>` | Response header values; `header_values[i]` belongs to `header_names[i]`. |
| `url` | `string` | The URL that answered, after any redirects. |

## Associated functions

| Name | Description |
|------|-------------|
| [`start`](/packages/http/reference/http/stream/BodyStream/start) | Wraps `c`, whose head was just read, for reading the body that follows. |

## Methods

| Name | Description |
|------|-------------|
| [`header`](/packages/http/reference/http/stream/BodyStream/header) | The value of the first header field named `name` (any case), or `""`. |
| [`content_length`](/packages/http/reference/http/stream/BodyStream/content_length) | The body length from `Content-Length`, or -1 when the body is chunked or runs until the connection closes. |
| [`read`](/packages/http/reference/http/stream/BodyStream/read) | Reads the next piece of the body into the front of `buf` and returns its length: at least 1 byte while there is more, 0 at the end. |
| [`read_all`](/packages/http/reference/http/stream/BodyStream/read_all) | Reads the rest of the body and returns it; for small bodies. |
| [`finished`](/packages/http/reference/http/stream/BodyStream/finished) | Whether the whole body has been read. |
| [`close`](/packages/http/reference/http/stream/BodyStream/close) | Closes the connection. |

## Examples

```coil
use http::client::Client;
use http::request::Request;
use http::stream::zeroed;

fn main() {
    let c = Client::new();
    let req = Request::new();
    req.method("GET");
    req.url("https://example.com/big.tar.gz");
    let body = match c.open(req) {
        Result::Ok(b) => b,
        Result::Err(e) => panic e.show(),
    };
    let total = body.content_length(); // -1 when the server did not say
    let buf = zeroed(65536);
    let got = 0;
    while true {
        let n = match body.read(buf) {
            Result::Ok(n) => n,
            Result::Err(e) => panic e.show(),
        };
        if n == 0 {
            break;
        }
        got = got + n; // buf[0..n] is the next piece
    }
    body.close();
}
```

## See also

- [`BodyStream::read`](/packages/http/reference/http/stream/BodyStream/read)
- [`BodyStream::close`](/packages/http/reference/http/stream/BodyStream/close)
