---
slug: "http/http/proxy/Proxy/applies_to"
package: "http"
title: "Proxy::applies_to"
description: "Whether a request to host goes through the proxy: false when a bypass entry matches it."
module: "http::proxy"
kind: "method"
name: "applies_to"
parent: "Proxy"
signature: "pub fn applies_to(string host) -> bool"
import: "use http::proxy::{Proxy};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/proxy.coil#L138"
order: 2
---

Whether a request to `host` goes through the proxy: `false` when a bypass entry matches it.

Called on a `Proxy` value as `value.applies_to(…)`.

## Parameters

| Name | Type |
|------|------|
| `host` | `string` |

## Returns

`bool`

## See also

- [`Proxy`](/packages/http/reference/http/proxy/Proxy): An HTTP forward proxy and the hosts that bypass it.
- [`Proxy::parse`](/packages/http/reference/http/proxy/Proxy/parse): Parses a proxy URL: `http://[user:password@]host[:port][/]`, or the same without the scheme.
- [`Proxy::bypass`](/packages/http/reference/http/proxy/Proxy/bypass): Adds `NO_PROXY` style entries: a comma-separated list of hosts, domain suffixes (`.example.com` or `example.com`, which also covers its subdomains) or `*` for every host.
- [`Proxy::tunnel`](/packages/http/reference/http/proxy/Proxy/tunnel): Opens a TCP connection to the proxy and a `CONNECT host:port` tunnel through it; the returned stream talks to `host:port`.
