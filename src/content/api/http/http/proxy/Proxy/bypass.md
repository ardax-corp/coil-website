---
slug: "http/http/proxy/Proxy/bypass"
package: "http"
title: "Proxy::bypass"
description: "Adds NO_PROXY style entries: a comma-separated list of hosts, domain suffixes (.example.com or example.com, which also covers its subdomains) or * for every host. A host:port entry matches by host; CIDR ranges are kept but match only the same literal address."
module: "http::proxy"
kind: "method"
name: "bypass"
parent: "Proxy"
signature: "pub fn bypass(string entries)"
import: "use http::proxy::{Proxy};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/proxy.coil#L114"
order: 1
---

Adds `NO_PROXY` style entries: a comma-separated list of hosts, domain suffixes (`.example.com` or `example.com`, which also covers its subdomains) or `*` for every host. A `host:port` entry matches by host; CIDR ranges are kept but match only the same literal address.

Called on a `Proxy` value as `value.bypass(…)`.

## Parameters

| Name | Type |
|------|------|
| `entries` | `string` |

## See also

- [`Proxy`](/packages/http/reference/http/proxy/Proxy): An HTTP forward proxy and the hosts that bypass it.
- [`Proxy::parse`](/packages/http/reference/http/proxy/Proxy/parse): Parses a proxy URL: `http://[user:password@]host[:port][/]`, or the same without the scheme.
- [`Proxy::applies_to`](/packages/http/reference/http/proxy/Proxy/applies_to): Whether a request to `host` goes through the proxy: `false` when a bypass entry matches it.
- [`Proxy::tunnel`](/packages/http/reference/http/proxy/Proxy/tunnel): Opens a TCP connection to the proxy and a `CONNECT host:port` tunnel through it; the returned stream talks to `host:port`.
