---
slug: "http/http/client/Client/proxy_from_env"
package: "http"
title: "Client::proxy_from_env"
description: "Takes the proxy from the environment as curl does: HTTPS_PROXY, else HTTP_PROXY, else ALL_PROXY (lower-case names first), with NO_PROXY hosts going direct. Returns whether one was set. Needs --allow-env; without it, or with nothing set, requests go direct."
module: "http::client"
kind: "method"
name: "proxy_from_env"
parent: "Client"
signature: "pub fn proxy_from_env() -> bool"
import: "use http::client::{Client};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/client.coil#L122"
order: 3
---

Takes the proxy from the environment as curl does: `HTTPS_PROXY`, else `HTTP_PROXY`, else `ALL_PROXY` (lower-case names first), with `NO_PROXY` hosts going direct. Returns whether one was set. Needs `--allow-env`; without it, or with nothing set, requests go direct.

Called on a `Client` value as `value.proxy_from_env(…)`.

## Returns

`bool`

## See also

- [`Client`](/packages/http/reference/http/client/Client): An HTTP client for `http://` and `https://` URLs.
- [`Client::new`](/packages/http/reference/http/client/Client/new): A client with HTTP/1.1 connection pooling on and no open connections.
- [`Client::no_pool`](/packages/http/reference/http/client/Client/no_pool): Turns pooling off: later requests send `Connection: close` and close their connection after the response.
- [`Client::proxy`](/packages/http/reference/http/client/Client/proxy): Sends every later HTTP/1.1 request through the HTTP proxy at `url` (`http://[user:password@]host[:port]`), as a CONNECT tunnel; see `Proxy::parse` for its errors.
- [`Client::ca_file`](/packages/http/reference/http/client/Client/ca_file): Trusts the PEM certificates in the file at `path` for `https`, on top of the bundled Mozilla roots (a company CA, or a proxy that inspects TLS).
- [`Client::connect_timeout`](/packages/http/reference/http/client/Client/connect_timeout): Fails connecting (the TCP connect, and the TLS handshake for `https`) when either takes longer than `ms` milliseconds, with `Io(TimedOut)` / `Tls`; 0 or less (the default) waits as long as it takes.
- [`Client::follow_redirects`](/packages/http/reference/http/client/Client/follow_redirects): Follows up to `n` redirects (301, 302, 303, 307, 308) in `send`, `get`, `post` and `open`; 0 (the default) returns the 3xx response as it is.
- [`Client::close`](/packages/http/reference/http/client/Client/close): Closes every pooled HTTP/1.1 connection and the HTTP/2 session.
