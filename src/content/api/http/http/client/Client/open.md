---
slug: "http/http/client/Client/open"
package: "http"
title: "Client::open"
description: "Sends req over HTTP/1.1 on a connection of its own and returns once the status line and header fields are in, with the body still to be read from the returned BodyStream; for downloads too large to hold in memory, or to show progress. Redirects are followed as send follows them. Errors are as for send."
module: "http::client"
kind: "method"
name: "open"
parent: "Client"
signature: "pub fn open(Request req) -> Result<BodyStream, HttpError>"
import: "use http::client::{Client};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/client.coil#L271"
order: 10
---

Sends `req` over HTTP/1.1 on a connection of its own and returns once the status line and header fields are in, with the body still to be read from the returned `BodyStream`; for downloads too large to hold in memory, or to show progress. Redirects are followed as [`send`](/packages/http/reference/http/client/Client/send) follows them. Errors are as for [`send`](/packages/http/reference/http/client/Client/send).

Called on a `Client` value as `value.open(…)`.

## Parameters

| Name | Type |
|------|------|
| `req` | `Request` |

## Returns

`Result<BodyStream, HttpError>`

## See also

- [`Client::send`](/packages/http/reference/http/client/Client/send)
- [`Client`](/packages/http/reference/http/client/Client): An HTTP client for `http://` and `https://` URLs.
- [`Client::new`](/packages/http/reference/http/client/Client/new): A client with HTTP/1.1 connection pooling on and no open connections.
- [`Client::no_pool`](/packages/http/reference/http/client/Client/no_pool): Turns pooling off: later requests send `Connection: close` and close their connection after the response.
- [`Client::proxy`](/packages/http/reference/http/client/Client/proxy): Sends every later HTTP/1.1 request through the HTTP proxy at `url` (`http://[user:password@]host[:port]`), as a CONNECT tunnel; see `Proxy::parse` for its errors.
- [`Client::proxy_from_env`](/packages/http/reference/http/client/Client/proxy_from_env): Takes the proxy from the environment as curl does: `HTTPS_PROXY`, else `HTTP_PROXY`, else `ALL_PROXY` (lower-case names first), with `NO_PROXY` hosts going direct.
- [`Client::ca_file`](/packages/http/reference/http/client/Client/ca_file): Trusts the PEM certificates in the file at `path` for `https`, on top of the bundled Mozilla roots (a company CA, or a proxy that inspects TLS).
- [`Client::connect_timeout`](/packages/http/reference/http/client/Client/connect_timeout): Fails connecting (the TCP connect, and the TLS handshake for `https`) when either takes longer than `ms` milliseconds, with `Io(TimedOut)` / `Tls`; 0 or less (the default) waits as long as it takes.
