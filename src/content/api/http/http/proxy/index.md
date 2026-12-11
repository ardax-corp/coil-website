---
slug: "http/http/proxy/index"
package: "http"
title: "http::proxy"
description: "The http::proxy module."
module: "http::proxy"
kind: "module"
name: "http::proxy"
origin: "package"
auto: false
order: 8
---

Part of the [http](/packages/http) package ([coil-http](https://github.com/ardax-corp/coil-http)), not the compiler or coil-stdlib. Add it to `[dependencies]` in `coil.toml` to use it (see the [package overview](/packages/http)).

Import what you use (`use path::*` is not allowed):

```coil
use http::proxy::{Proxy, proxy_from_env};
```

## Types

| Name | Description |
|------|-------------|
| [`Proxy`](/packages/http/reference/http/proxy/Proxy) | An HTTP forward proxy and the hosts that bypass it. |

## Functions

| Name | Description |
|------|-------------|
| [`proxy_from_env`](/packages/http/reference/http/proxy/proxy_from_env) | The proxy for `scheme` ([`http`](/packages/http/reference/http) or `https`) from the environment, as curl reads it: `https_proxy` / `HTTPS_PROXY` (or `http_proxy` / `HTTP_PROXY`), then `all_proxy` / `ALL_PROXY`, with `no_proxy` / `NO_PROXY` as its bypass list. |
