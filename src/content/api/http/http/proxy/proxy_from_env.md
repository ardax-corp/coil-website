---
slug: "http/http/proxy/proxy_from_env"
package: "http"
title: "proxy_from_env"
description: "The proxy for scheme (http or https) from the environment, as curl reads it: https_proxy / HTTPS_PROXY (or http_proxy / HTTP_PROXY), then all_proxy / ALL_PROXY, with no_proxy / NO_PROXY as its bypass list. None when none is set, it does not parse, or the program has no --allow-env."
module: "http::proxy"
kind: "fn"
name: "proxy_from_env"
signature: "fn proxy_from_env(string scheme) -> Option<Proxy>"
import: "use http::proxy::{proxy_from_env};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/proxy.coil#L200"
order: 1
---

The proxy for `scheme` ([`http`](/packages/http/reference/http) or `https`) from the environment, as curl reads it: `https_proxy` / `HTTPS_PROXY` (or `http_proxy` / `HTTP_PROXY`), then `all_proxy` / `ALL_PROXY`, with `no_proxy` / `NO_PROXY` as its bypass list. `None` when none is set, it does not parse, or the program has no `--allow-env`.

## Parameters

| Name | Type |
|------|------|
| `scheme` | `string` |

## Returns

`Option<Proxy>`

## See also

- [`http`](/packages/http/reference/http)
