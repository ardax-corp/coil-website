---
slug: "http/http/client/Client/h2_get"
package: "http"
title: "Client::h2_get"
description: "Sends GET url over HTTP/2 (HTTP/1.1 when an https:// server does not select h2)."
module: "http::client"
kind: "method"
name: "h2_get"
parent: "Client"
signature: "pub fn h2_get(string url) -> Result<Response, HttpError>"
import: "use http::client::{Client};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/client.coil#L415"
order: 13
---

Sends `GET url` over HTTP/2 (HTTP/1.1 when an `https://` server does not select [`h2`](/packages/http/reference/http/h2)).

The first call dials the origin; later calls to the same origin open a new
stream on that connection, and a call to another origin replaces it. Response
header fields and trailers are on the returned `Response`.

Called on a `Client` value as `value.h2_get(…)`.

## Parameters

| Name | Type |
|------|------|
| `url` | `string` |

## Returns

`Result<Response, HttpError>`

## Examples

```coil
use http::client::Client;
use http::response::header_get;

fn main() {
    let c = Client::new();
    let a = c.h2_get("https://example.com/a");
    let b = c.h2_get("https://example.com/b");
    c.close();
}
```

## See also

- [`http::h2`](/packages/http/reference/http/h2)
- [`Client`](/packages/http/reference/http/client/Client): An HTTP client for `http://` and `https://` URLs.
- [`Client::new`](/packages/http/reference/http/client/Client/new): A client with HTTP/1.1 connection pooling on and no open connections.
- [`Client::no_pool`](/packages/http/reference/http/client/Client/no_pool): Turns pooling off: later requests send `Connection: close` and close their connection after the response.
- [`Client::proxy`](/packages/http/reference/http/client/Client/proxy): Sends every later HTTP/1.1 request through the HTTP proxy at `url` (`http://[user:password@]host[:port]`), as a CONNECT tunnel; see `Proxy::parse` for its errors.
- [`Client::proxy_from_env`](/packages/http/reference/http/client/Client/proxy_from_env): Takes the proxy from the environment as curl does: `HTTPS_PROXY`, else `HTTP_PROXY`, else `ALL_PROXY` (lower-case names first), with `NO_PROXY` hosts going direct.
- [`Client::ca_file`](/packages/http/reference/http/client/Client/ca_file): Trusts the PEM certificates in the file at `path` for `https`, on top of the bundled Mozilla roots (a company CA, or a proxy that inspects TLS).
- [`Client::connect_timeout`](/packages/http/reference/http/client/Client/connect_timeout): Fails connecting (the TCP connect, and the TLS handshake for `https`) when either takes longer than `ms` milliseconds, with `Io(TimedOut)` / `Tls`; 0 or less (the default) waits as long as it takes.
