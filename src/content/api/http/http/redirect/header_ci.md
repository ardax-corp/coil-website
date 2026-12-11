---
slug: "http/http/redirect/header_ci"
package: "http"
title: "header_ci"
description: "The value of the first field named name (any case) in a header list, or \"\"."
module: "http::redirect"
kind: "fn"
name: "header_ci"
signature: "fn header_ci(Vec<string> names, Vec<string> values, string name) -> string"
import: "use http::redirect::{header_ci};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/redirect.coil#L12"
order: 0
---

The value of the first field named `name` (any case) in a header list, or `""`.

## Parameters

| Name | Type |
|------|------|
| `names` | `Vec<string>` |
| `values` | `Vec<string>` |
| `name` | `string` |

## Returns

`string`

## See also

- [`origin_of`](/packages/http/reference/http/redirect/origin_of): `scheme://host[:port]` of `u`, the port only when it is not the default.
- [`resolve_location`](/packages/http/reference/http/redirect/resolve_location): The absolute URL a `Location` value names, resolved against `base`.
- [`redirect_request`](/packages/http/reference/http/redirect/redirect_request): The request to send next when `status` / `location` redirect `req` (sent to `u`), or `None` when the response is not a redirect (or has no `Location`).
