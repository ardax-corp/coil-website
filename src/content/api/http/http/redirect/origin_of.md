---
slug: "http/http/redirect/origin_of"
package: "http"
title: "origin_of"
description: "scheme://host[:port] of u, the port only when it is not the default."
module: "http::redirect"
kind: "fn"
name: "origin_of"
signature: "fn origin_of(Url u) -> string"
import: "use http::redirect::{origin_of};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/redirect.coil#L31"
order: 1
---

`scheme://host[:port]` of `u`, the port only when it is not the default.

## Parameters

| Name | Type |
|------|------|
| `u` | `Url` |

## Returns

`string`

## See also

- [`header_ci`](/packages/http/reference/http/redirect/header_ci): The value of the first field named `name` (any case) in a header list, or `""`.
- [`resolve_location`](/packages/http/reference/http/redirect/resolve_location): The absolute URL a `Location` value names, resolved against `base`.
- [`redirect_request`](/packages/http/reference/http/redirect/redirect_request): The request to send next when `status` / `location` redirect `req` (sent to `u`), or `None` when the response is not a redirect (or has no `Location`).
