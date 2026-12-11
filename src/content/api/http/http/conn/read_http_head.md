---
slug: "http/http/conn/read_http_head"
package: "http"
title: "read_http_head"
description: "Reads the head of one HTTP/1.1 message from c: the start line and header fields up to and including the blank line. Whatever was read past it (the start of the body) stays on c for read_http_message or a BodyStream. Returns Protocol when the peer closes before the head is complete and Io when the socket fails."
module: "http::conn"
kind: "fn"
name: "read_http_head"
signature: "fn read_http_head(HttpConn c) -> Result<Vec<byte>, HttpError>"
import: "use http::conn::{read_http_head};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/conn.coil#L302"
order: 3
---

Reads the head of one HTTP/1.1 message from `c`: the start line and header fields up to and including the blank line. Whatever was read past it (the start of the body) stays on `c` for [`read_http_message`](/packages/http/reference/http/conn/read_http_message) or a `BodyStream`. Returns `Protocol` when the peer closes before the head is complete and `Io` when the socket fails.

## Parameters

| Name | Type |
|------|------|
| `c` | `HttpConn` |

## Returns

`Result<Vec<byte>, HttpError>`

## See also

- [`http::conn::read_http_message`](/packages/http/reference/http/conn/read_http_message)
- [`close_conn`](/packages/http/reference/http/conn/close_conn): Closes `c`'s stream.
- [`read_request_bytes`](/packages/http/reference/http/conn/read_request_bytes): Reads one complete HTTP/1.1 message from a fresh connection `s`.
