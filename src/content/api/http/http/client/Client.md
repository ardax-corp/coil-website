---
slug: "http/http/client/Client"
package: "http"
title: "Client"
description: "An HTTP client for http:// and https:// URLs."
module: "http::client"
kind: "class"
name: "Client"
signature: "class Client"
import: "use http::client::{Client};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/client.coil#L88"
order: 0
---

An HTTP client for `http://` and `https://` URLs.

[`get`](/packages/http/reference/http/client/Client/get), [`post`](/packages/http/reference/http/client/Client/post) and [`send`](/packages/http/reference/http/client/Client/send) speak HTTP/1.1. By default they send
`Connection: keep-alive` and return the connection to a per-client pool
(`ConnPool`, up to 4 idle connections) when the response allows it, so later
requests to the same scheme, host and port reuse the socket. [`no_pool`](/packages/http/reference/http/client/Client/no_pool)
switches to one connection per request.

[`h2_get`](/packages/http/reference/http/client/Client/h2_get), [`h2_post`](/packages/http/reference/http/client/Client/h2_post) and [`h2_send`](/packages/http/reference/http/client/Client/h2_send) speak HTTP/2 on one connection per client,
kept separately from the HTTP/1.1 pool. Cleartext URLs use prior knowledge (the
connection preface is sent straight away); `https://` offers ALPN
`h2,http/1.1` and falls back to HTTP/1.1 on the same connection when the
server does not pick [`h2`](/packages/http/reference/http/h2).

HTTPS certificates are verified against the bundled webpki roots through coil-tls,
plus any [`ca_file`](/packages/http/reference/http/client/Client/ca_file). The program needs `--allow-net`, and for HTTPS the `libtls`
grants (see the package README). [`proxy`](/packages/http/reference/http/client/Client/proxy) / [`proxy_from_env`](/packages/http/reference/http/client/Client/proxy_from_env) tunnel requests
through an HTTP proxy, [`follow_redirects`](/packages/http/reference/http/client/Client/follow_redirects) follows 3xx answers (off by default),
[`connect_timeout`](/packages/http/reference/http/client/Client/connect_timeout) bounds connecting, and [`open`](/packages/http/reference/http/client/Client/open) streams a large body. There are
no cookies; a non-2xx status is an ordinary `Ok` response.

Call [`close`](/packages/http/reference/http/client/Client/close) when done: dropping the client closes its sockets only when the
garbage collector runs.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/packages/http/reference/http/client/Client/new) | A client with HTTP/1.1 connection pooling on and no open connections. |

## Methods

| Name | Description |
|------|-------------|
| [`no_pool`](/packages/http/reference/http/client/Client/no_pool) | Turns pooling off: later requests send `Connection: close` and close their connection after the response. |
| [`proxy`](/packages/http/reference/http/client/Client/proxy) | Sends every later HTTP/1.1 request through the HTTP proxy at `url` (`http://[user:password@]host[:port]`), as a CONNECT tunnel; see `Proxy::parse` for its errors. |
| [`proxy_from_env`](/packages/http/reference/http/client/Client/proxy_from_env) | Takes the proxy from the environment as curl does: `HTTPS_PROXY`, else `HTTP_PROXY`, else `ALL_PROXY` (lower-case names first), with `NO_PROXY` hosts going direct. |
| [`ca_file`](/packages/http/reference/http/client/Client/ca_file) | Trusts the PEM certificates in the file at `path` for `https`, on top of the bundled Mozilla roots (a company CA, or a proxy that inspects TLS). |
| [`connect_timeout`](/packages/http/reference/http/client/Client/connect_timeout) | Fails connecting (the TCP connect, and the TLS handshake for `https`) when either takes longer than `ms` milliseconds, with `Io(TimedOut)` / `Tls`; 0 or less (the default) waits as long as it takes. |
| [`follow_redirects`](/packages/http/reference/http/client/Client/follow_redirects) | Follows up to `n` redirects (301, 302, 303, 307, 308) in [`send`](/packages/http/reference/http/client/Client/send), [`get`](/packages/http/reference/http/client/Client/get), [`post`](/packages/http/reference/http/client/Client/post) and [`open`](/packages/http/reference/http/client/Client/open); 0 (the default) returns the 3xx response as it is. |
| [`close`](/packages/http/reference/http/client/Client/close) | Closes every pooled HTTP/1.1 connection and the HTTP/2 session. |
| [`request_send`](/packages/http/reference/http/client/Client/request_send) | Sends an already serialized request head plus `body` to `u` and reads one response. |
| [`send`](/packages/http/reference/http/client/Client/send) | Sends `req` over HTTP/1.1 and returns the response. |
| [`open`](/packages/http/reference/http/client/Client/open) | Sends `req` over HTTP/1.1 on a connection of its own and returns once the status line and header fields are in, with the body still to be read from the returned `BodyStream`; for downloads too large to hold in memory, or to show progress. |
| [`get`](/packages/http/reference/http/client/Client/get) | Sends `GET url` over HTTP/1.1. |
| [`post`](/packages/http/reference/http/client/Client/post) | Sends `POST url` with `body` over HTTP/1.1. |
| [`h2_get`](/packages/http/reference/http/client/Client/h2_get) | Sends `GET url` over HTTP/2 (HTTP/1.1 when an `https://` server does not select [`h2`](/packages/http/reference/http/h2)). |
| [`h2_post`](/packages/http/reference/http/client/Client/h2_post) | Sends `POST url` with `body` over HTTP/2, like [`h2_get`](/packages/http/reference/http/client/Client/h2_get). |
| [`h2_send`](/packages/http/reference/http/client/Client/h2_send) | Sends `req` over HTTP/2, like [`h2_get`](/packages/http/reference/http/client/Client/h2_get), with its method, header fields and body. |

## Examples

```coil
use http::client::Client;
use string::{from_bytes, to_bytes};

fn main() {
    let c = Client::new();
    let r = match c.get("https://example.com/") {
        Result::Ok(r) => r,
        Result::Err(e) => panic e.show(),
    };
    if r.status != 200 {
        panic "unexpected status";
    }
    let page = from_bytes(r.body);

    let posted = c.post("http://127.0.0.1:8080/echo", to_bytes("hello"));
    c.close();
}
```

## See also

- [`Client::get`](/packages/http/reference/http/client/Client/get)
- [`Client::post`](/packages/http/reference/http/client/Client/post)
- [`Client::send`](/packages/http/reference/http/client/Client/send)
- [`Client::no_pool`](/packages/http/reference/http/client/Client/no_pool)
- [`Client::h2_get`](/packages/http/reference/http/client/Client/h2_get)
- [`Client::h2_post`](/packages/http/reference/http/client/Client/h2_post)
- [`Client::h2_send`](/packages/http/reference/http/client/Client/h2_send)
- [`http::h2`](/packages/http/reference/http/h2)
- [`Client::ca_file`](/packages/http/reference/http/client/Client/ca_file)
- [`Client::proxy`](/packages/http/reference/http/client/Client/proxy)
- [`Client::proxy_from_env`](/packages/http/reference/http/client/Client/proxy_from_env)
- [`Client::follow_redirects`](/packages/http/reference/http/client/Client/follow_redirects)
- [`Client::connect_timeout`](/packages/http/reference/http/client/Client/connect_timeout)
- [`Client::open`](/packages/http/reference/http/client/Client/open)
- [`Client::close`](/packages/http/reference/http/client/Client/close)
