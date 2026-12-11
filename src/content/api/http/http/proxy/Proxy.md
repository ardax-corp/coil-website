---
slug: "http/http/proxy/Proxy"
package: "http"
title: "Proxy"
description: "An HTTP forward proxy and the hosts that bypass it."
module: "http::proxy"
kind: "class"
name: "Proxy"
signature: "class Proxy"
import: "use http::proxy::{Proxy};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/proxy.coil#L43"
order: 0
---

An HTTP forward proxy and the hosts that bypass it.

`Client::proxy` routes every request through one, and
`Client::proxy_from_env` builds one from `HTTPS_PROXY` / `HTTP_PROXY` and
`NO_PROXY`. Each connection opens a `CONNECT host:port` tunnel through the
proxy, and TLS (for `https`) runs end to end inside it, so the proxy never
sees the request.

## Fields

| Field | Type | Description |
|-------|------|-------------|
| `host` | `string` | The proxy's host name or IPv4 address. |
| `port` | `int` | The proxy's port (1080 when the URL names none, as curl does). |
| `auth` | `string` | The `Proxy-Authorization` value (`Basic …`) from the URL's user info, or `""`. |
| `bypass_list` | `Vec<string>` | `NO_PROXY` entries: a host, a `.domain` / `domain` suffix, or `*`. |

## Associated functions

| Name | Description |
|------|-------------|
| [`parse`](/packages/http/reference/http/proxy/Proxy/parse) | Parses a proxy URL: `http://[user:password@]host[:port][/]`, or the same without the scheme. |

## Methods

| Name | Description |
|------|-------------|
| [`bypass`](/packages/http/reference/http/proxy/Proxy/bypass) | Adds `NO_PROXY` style entries: a comma-separated list of hosts, domain suffixes (`.example.com` or `example.com`, which also covers its subdomains) or `*` for every host. |
| [`applies_to`](/packages/http/reference/http/proxy/Proxy/applies_to) | Whether a request to `host` goes through the proxy: `false` when a bypass entry matches it. |
| [`tunnel`](/packages/http/reference/http/proxy/Proxy/tunnel) | Opens a TCP connection to the proxy and a `CONNECT host:port` tunnel through it; the returned stream talks to `host:port`. |

## Examples

```coil
use tests::assert;
use http::proxy::Proxy;

let p = match Proxy::parse("http://user:secret@proxy.example:3128") {
    Result::Ok(p) => p,
    Result::Err(e) => panic e.show(),
};
assert!(p.host == "proxy.example");
assert!(p.port == 3128);
p.bypass("internal.example");
assert!(p.applies_to("github.com"));
assert!(p.applies_to("api.internal.example") == false);
```
