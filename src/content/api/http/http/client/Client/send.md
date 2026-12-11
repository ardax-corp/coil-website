---
slug: "http/http/client/Client/send"
package: "http"
title: "Client::send"
description: "Sends req over HTTP/1.1 and returns the response."
module: "http::client"
kind: "method"
name: "send"
parent: "Client"
signature: "pub fn send(Request req) -> Result<Response, HttpError>"
import: "use http::client::{Client};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/client.coil#L240"
order: 9
---

Sends `req` over HTTP/1.1 and returns the response.

Returns `BadUrl` when the URL or method does not parse or holds CR / LF,
`InvalidHeader` for CR / LF in a header field, `UnsupportedScheme` for anything
but [`http`](/packages/http/reference/http) and `https`, `Io` / `Tls` when connecting or the socket fails, and
`Protocol` when the response is malformed.

Called on a `Client` value as `value.send(…)`.

## Parameters

| Name | Type |
|------|------|
| `req` | `Request` |

## Returns

`Result<Response, HttpError>`

## Examples

```coil
use http::client::Client;
use http::request::Request;
use string::to_bytes;

fn main() {
    let c = Client::new();
    let req = Request::new();
    req.method("PUT");
    req.url("http://127.0.0.1:8080/items/1");
    req.header("Content-Type", "application/json");
    req.body(to_bytes("{}"));
    match c.send(req) {
        Result::Ok(r) => r.status,
        Result::Err(e) => panic e.show(),
    };
}
```

## See also

- [`http`](/packages/http/reference/http)
- [`Client`](/packages/http/reference/http/client/Client): An HTTP client for `http://` and `https://` URLs.
- [`Client::new`](/packages/http/reference/http/client/Client/new): A client with HTTP/1.1 connection pooling on and no open connections.
- [`Client::no_pool`](/packages/http/reference/http/client/Client/no_pool): Turns pooling off: later requests send `Connection: close` and close their connection after the response.
- [`Client::proxy`](/packages/http/reference/http/client/Client/proxy): Sends every later HTTP/1.1 request through the HTTP proxy at `url` (`http://[user:password@]host[:port]`), as a CONNECT tunnel; see `Proxy::parse` for its errors.
- [`Client::proxy_from_env`](/packages/http/reference/http/client/Client/proxy_from_env): Takes the proxy from the environment as curl does: `HTTPS_PROXY`, else `HTTP_PROXY`, else `ALL_PROXY` (lower-case names first), with `NO_PROXY` hosts going direct.
- [`Client::ca_file`](/packages/http/reference/http/client/Client/ca_file): Trusts the PEM certificates in the file at `path` for `https`, on top of the bundled Mozilla roots (a company CA, or a proxy that inspects TLS).
- [`Client::connect_timeout`](/packages/http/reference/http/client/Client/connect_timeout): Fails connecting (the TCP connect, and the TLS handshake for `https`) when either takes longer than `ms` milliseconds, with `Io(TimedOut)` / `Tls`; 0 or less (the default) waits as long as it takes.
