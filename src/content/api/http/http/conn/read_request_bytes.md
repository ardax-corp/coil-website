---
slug: "http/http/conn/read_request_bytes"
package: "http"
title: "read_request_bytes"
description: "Reads one complete HTTP/1.1 message from a fresh connection s."
module: "http::conn"
kind: "fn"
name: "read_request_bytes"
signature: "fn read_request_bytes(Conn s) -> Result<Vec<byte>, HttpError>"
import: "use http::conn::{read_request_bytes};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/conn.coil#L406"
order: 5
---

Reads one complete HTTP/1.1 message from a fresh connection `s`.

## Parameters

| Name | Type |
|------|------|
| `s` | `Conn` |

## Returns

`Result<Vec<byte>, HttpError>`

## See also

- [`close_conn`](/packages/http/reference/http/conn/close_conn): Closes `c`'s stream.
- [`read_http_head`](/packages/http/reference/http/conn/read_http_head): Reads the head of one HTTP/1.1 message from `c`: the start line and header fields up to and including the blank line.
- [`read_http_message`](/packages/http/reference/http/conn/read_http_message): Reads one complete HTTP/1.1 message (head and body) from `c`.
