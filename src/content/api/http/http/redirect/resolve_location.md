---
slug: "http/http/redirect/resolve_location"
package: "http"
title: "resolve_location"
description: "The absolute URL a Location value names, resolved against base."
module: "http::redirect"
kind: "fn"
name: "resolve_location"
signature: "fn resolve_location(Url base, string location) -> string"
import: "use http::redirect::{resolve_location};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/redirect.coil#L57"
order: 2
---

The absolute URL a `Location` value names, resolved against `base`.

## Parameters

| Name | Type |
|------|------|
| `base` | `Url` |
| `location` | `string` |

## Returns

`string`

## Examples

```coil
use tests::assert;
use http::url::parse_url;
use http::redirect::resolve_location;

let base = match parse_url("https://example.com/a/b?x=1") {
    Result::Ok(u) => u,
    Result::Err(e) => panic e.show(),
};
assert!(resolve_location(base, "https://cdn.example/f") == "https://cdn.example/f");
assert!(resolve_location(base, "//cdn.example/f") == "https://cdn.example/f");
assert!(resolve_location(base, "/c") == "https://example.com/c");
assert!(resolve_location(base, "c") == "https://example.com/a/c");
```

## See also

- [`header_ci`](/packages/http/reference/http/redirect/header_ci): The value of the first field named `name` (any case) in a header list, or `""`.
- [`origin_of`](/packages/http/reference/http/redirect/origin_of): `scheme://host[:port]` of `u`, the port only when it is not the default.
- [`redirect_request`](/packages/http/reference/http/redirect/redirect_request): The request to send next when `status` / `location` redirect `req` (sent to `u`), or `None` when the response is not a redirect (or has no `Location`).
