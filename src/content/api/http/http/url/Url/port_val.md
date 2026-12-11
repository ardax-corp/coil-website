---
slug: "http/http/url/Url/port_val"
package: "http"
title: "Url::port_val"
description: "The port (same as the port field)."
module: "http::url"
kind: "method"
name: "port_val"
parent: "Url"
signature: "pub fn port_val() -> int"
import: "use http::url::{Url};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/url.coil#L148"
order: 2
---

The port (same as the `port` field).

Called on a `Url` value as `value.port_val(…)`.

## Returns

`int`

## See also

- [`Url`](/packages/http/reference/http/url/Url): A parsed `http`, `https`, `ws` or `wss` URL.
- [`Url::scheme_val`](/packages/http/reference/http/url/Url/scheme_val): The scheme (same as the `scheme` field).
- [`Url::host_val`](/packages/http/reference/http/url/Url/host_val): The host (same as the `host` field).
- [`Url::path_val`](/packages/http/reference/http/url/Url/path_val): The path and query (same as the `path` field).
