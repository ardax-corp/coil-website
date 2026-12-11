---
slug: "http/http/proxy/Proxy/tunnel"
package: "http"
title: "Proxy::tunnel"
description: "Opens a TCP connection to the proxy and a CONNECT host:port tunnel through it; the returned stream talks to host:port."
module: "http::proxy"
kind: "method"
name: "tunnel"
parent: "Proxy"
signature: "pub fn tunnel(string host, int port, int connect_ms) -> Result<Stream, HttpError>"
import: "use http::proxy::{Proxy};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/proxy.coil#L165"
order: 3
---

Opens a TCP connection to the proxy and a `CONNECT host:port` tunnel through it; the returned stream talks to `host:port`.

Returns `Proxy(status)` when the proxy answers anything but 2xx (407
asks for credentials, 403 is a policy refusal), `Io` when the socket
fails and `Protocol` when the answer is not HTTP.
`connect_ms` bounds the TCP connect to the proxy (0: no deadline).

Called on a `Proxy` value as `value.tunnel(…)`.

## Parameters

| Name | Type |
|------|------|
| `host` | `string` |
| `port` | `int` |
| `connect_ms` | `int` |

## Returns

`Result<Stream, HttpError>`

## See also

- [`Proxy`](/packages/http/reference/http/proxy/Proxy): An HTTP forward proxy and the hosts that bypass it.
- [`Proxy::parse`](/packages/http/reference/http/proxy/Proxy/parse): Parses a proxy URL: `http://[user:password@]host[:port][/]`, or the same without the scheme.
- [`Proxy::bypass`](/packages/http/reference/http/proxy/Proxy/bypass): Adds `NO_PROXY` style entries: a comma-separated list of hosts, domain suffixes (`.example.com` or `example.com`, which also covers its subdomains) or `*` for every host.
- [`Proxy::applies_to`](/packages/http/reference/http/proxy/Proxy/applies_to): Whether a request to `host` goes through the proxy: `false` when a bypass entry matches it.
