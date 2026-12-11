---
slug: "http/http/client/Client/request_send"
package: "http"
title: "Client::request_send"
description: "Sends an already serialized request head plus body to u and reads one response."
module: "http::client"
kind: "method"
name: "request_send"
parent: "Client"
signature: "pub fn request_send(Vec<byte> head, Url u, Vec<byte> body) -> Result<Response, HttpError>"
import: "use http::client::{Client};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/client.coil#L176"
order: 8
---

Sends an already serialized request head plus `body` to `u` and reads one response.

Low-level: `head` must be a complete HTTP/1.1 head (see `build_request_head`).
Prefer [`send`](/packages/http/reference/http/client/Client/send). The connection goes back to the pool when pooling is on and the
response was framed; on any error it is closed.

Called on a `Client` value as `value.request_send(…)`.

## Parameters

| Name | Type |
|------|------|
| `head` | `Vec<byte>` |
| `u` | `Url` |
| `body` | `Vec<byte>` |

## Returns

`Result<Response, HttpError>`

## See also

- [`Client::send`](/packages/http/reference/http/client/Client/send)
- [`Client`](/packages/http/reference/http/client/Client): An HTTP client for `http://` and `https://` URLs.
- [`Client::new`](/packages/http/reference/http/client/Client/new): A client with HTTP/1.1 connection pooling on and no open connections.
- [`Client::no_pool`](/packages/http/reference/http/client/Client/no_pool): Turns pooling off: later requests send `Connection: close` and close their connection after the response.
- [`Client::proxy`](/packages/http/reference/http/client/Client/proxy): Sends every later HTTP/1.1 request through the HTTP proxy at `url` (`http://[user:password@]host[:port]`), as a CONNECT tunnel; see `Proxy::parse` for its errors.
- [`Client::proxy_from_env`](/packages/http/reference/http/client/Client/proxy_from_env): Takes the proxy from the environment as curl does: `HTTPS_PROXY`, else `HTTP_PROXY`, else `ALL_PROXY` (lower-case names first), with `NO_PROXY` hosts going direct.
- [`Client::ca_file`](/packages/http/reference/http/client/Client/ca_file): Trusts the PEM certificates in the file at `path` for `https`, on top of the bundled Mozilla roots (a company CA, or a proxy that inspects TLS).
- [`Client::connect_timeout`](/packages/http/reference/http/client/Client/connect_timeout): Fails connecting (the TCP connect, and the TLS handshake for `https`) when either takes longer than `ms` milliseconds, with `Io(TimedOut)` / `Tls`; 0 or less (the default) waits as long as it takes.
