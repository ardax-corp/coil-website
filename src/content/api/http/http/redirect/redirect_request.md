---
slug: "http/http/redirect/redirect_request"
package: "http"
title: "redirect_request"
description: "The request to send next when status / location redirect req (sent to u), or None when the response is not a redirect (or has no Location). Fails with Redirect for a redirect from https to http and BadUrl when the target does not parse."
module: "http::redirect"
kind: "fn"
name: "redirect_request"
signature: "fn redirect_request( Request req, Url u, int status, string location, ) -> Result<Option<Request>, HttpError>"
import: "use http::redirect::{redirect_request};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/redirect.coil#L94"
order: 3
---

The request to send next when `status` / `location` redirect `req` (sent to `u`), or `None` when the response is not a redirect (or has no `Location`). Fails with `Redirect` for a redirect from `https` to [`http`](/packages/http/reference/http) and `BadUrl` when the target does not parse.

## Parameters

| Name | Type |
|------|------|
| `req` | `Request` |
| `u` | `Url` |
| `status` | `int` |
| `location` | `string` |

## Returns

`Result<Option<Request>, HttpError>`

## See also

- [`http`](/packages/http/reference/http)
- [`header_ci`](/packages/http/reference/http/redirect/header_ci): The value of the first field named `name` (any case) in a header list, or `""`.
- [`origin_of`](/packages/http/reference/http/redirect/origin_of): `scheme://host[:port]` of `u`, the port only when it is not the default.
- [`resolve_location`](/packages/http/reference/http/redirect/resolve_location): The absolute URL a `Location` value names, resolved against `base`.
