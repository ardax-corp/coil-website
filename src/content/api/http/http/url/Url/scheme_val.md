---
slug: "http/http/url/Url/scheme_val"
package: "http"
title: "Url::scheme_val"
description: "The scheme (same as the scheme field)."
module: "http::url"
kind: "method"
name: "scheme_val"
parent: "Url"
signature: "pub fn scheme_val() -> string"
import: "use http::url::{Url};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/url.coil#L138"
order: 0
---

The scheme (same as the `scheme` field).

Called on a `Url` value as `value.scheme_val(…)`.

## Returns

`string`

## See also

- [`Url`](/packages/http/reference/http/url/Url): A parsed `http`, `https`, `ws` or `wss` URL.
- [`Url::host_val`](/packages/http/reference/http/url/Url/host_val): The host (same as the `host` field).
- [`Url::port_val`](/packages/http/reference/http/url/Url/port_val): The port (same as the `port` field).
- [`Url::path_val`](/packages/http/reference/http/url/Url/path_val): The path and query (same as the `path` field).
