---
slug: "http/http/redirect/index"
package: "http"
title: "http::redirect"
description: "The http::redirect module."
module: "http::redirect"
kind: "module"
name: "http::redirect"
origin: "package"
auto: false
order: 9
---

Part of the [http](/packages/http) package ([coil-http](https://github.com/ardax-corp/coil-http)), not the compiler or coil-stdlib. Add it to `[dependencies]` in `coil.toml` to use it (see the [package overview](/packages/http)).

Import what you use (`use path::*` is not allowed):

```coil
use http::redirect::{header_ci, origin_of};
```

## Functions

| Name | Description |
|------|-------------|
| [`header_ci`](/packages/http/reference/http/redirect/header_ci) | The value of the first field named `name` (any case) in a header list, or `""`. |
| [`origin_of`](/packages/http/reference/http/redirect/origin_of) | `scheme://host[:port]` of `u`, the port only when it is not the default. |
| [`resolve_location`](/packages/http/reference/http/redirect/resolve_location) | The absolute URL a `Location` value names, resolved against `base`. |
| [`redirect_request`](/packages/http/reference/http/redirect/redirect_request) | The request to send next when `status` / `location` redirect `req` (sent to `u`), or `None` when the response is not a redirect (or has no `Location`). |
