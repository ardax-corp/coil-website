---
slug: "http/http/proxy/Proxy/parse"
package: "http"
title: "Proxy::parse"
description: "Parses a proxy URL: http://[user:password@]host[:port][/], or the same without the scheme."
module: "http::proxy"
kind: "static method"
name: "parse"
parent: "Proxy"
signature: "pub static fn parse(string url) -> Result<Proxy, HttpError>"
import: "use http::proxy::{Proxy};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/proxy.coil#L61"
order: 0
---

Parses a proxy URL: `http://[user:password@]host[:port][/]`, or the same without the scheme.

Returns `UnsupportedScheme` for any scheme but [`http`](/packages/http/reference/http) (a TLS
connection to the proxy itself is not supported) and `BadUrl` for an
empty host, a bad port or CR / LF.

## Parameters

| Name | Type |
|------|------|
| `url` | `string` |

## Returns

`Result<Proxy, HttpError>`

## See also

- [`http`](/packages/http/reference/http)
- [`Proxy`](/packages/http/reference/http/proxy/Proxy): An HTTP forward proxy and the hosts that bypass it.
- [`Proxy::bypass`](/packages/http/reference/http/proxy/Proxy/bypass): Adds `NO_PROXY` style entries: a comma-separated list of hosts, domain suffixes (`.example.com` or `example.com`, which also covers its subdomains) or `*` for every host.
- [`Proxy::applies_to`](/packages/http/reference/http/proxy/Proxy/applies_to): Whether a request to `host` goes through the proxy: `false` when a bypass entry matches it.
- [`Proxy::tunnel`](/packages/http/reference/http/proxy/Proxy/tunnel): Opens a TCP connection to the proxy and a `CONNECT host:port` tunnel through it; the returned stream talks to `host:port`.
