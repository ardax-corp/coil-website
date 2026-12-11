---
slug: "http/http/client/Client/follow_redirects"
package: "http"
title: "Client::follow_redirects"
description: "Follows up to n redirects (301, 302, 303, 307, 308) in send, get, post and open; 0 (the default) returns the 3xx response as it is. A 303, and a 301 / 302 answering a POST, is fetched again with GET and no body; the others keep the method and body. Authorization and Cookie are dropped when the redirect leaves the origin. More than n redirects, or one from https to http, fails with Redirect."
module: "http::client"
kind: "method"
name: "follow_redirects"
parent: "Client"
signature: "pub fn follow_redirects(int n)"
import: "use http::client::{Client};"
origin: "package"
source: "https://github.com/ardax-corp/coil-http/blob/aa2ead6d2fd3e827f5346ed3a4f2d6b95f78db2a/src/http/client.coil#L153"
order: 6
---

Follows up to `n` redirects (301, 302, 303, 307, 308) in [`send`](/packages/http/reference/http/client/Client/send), [`get`](/packages/http/reference/http/client/Client/get), [`post`](/packages/http/reference/http/client/Client/post) and [`open`](/packages/http/reference/http/client/Client/open); 0 (the default) returns the 3xx response as it is. A 303, and a 301 / 302 answering a POST, is fetched again with GET and no body; the others keep the method and body. `Authorization` and `Cookie` are dropped when the redirect leaves the origin. More than `n` redirects, or one from `https` to [`http`](/packages/http/reference/http), fails with `Redirect`.

Called on a `Client` value as `value.follow_redirects(…)`.

## Parameters

| Name | Type |
|------|------|
| `n` | `int` |

## See also

- [`Client::send`](/packages/http/reference/http/client/Client/send)
- [`Client::get`](/packages/http/reference/http/client/Client/get)
- [`Client::post`](/packages/http/reference/http/client/Client/post)
- [`Client::open`](/packages/http/reference/http/client/Client/open)
- [`http`](/packages/http/reference/http)
- [`Client`](/packages/http/reference/http/client/Client): An HTTP client for `http://` and `https://` URLs.
- [`Client::new`](/packages/http/reference/http/client/Client/new): A client with HTTP/1.1 connection pooling on and no open connections.
- [`Client::no_pool`](/packages/http/reference/http/client/Client/no_pool): Turns pooling off: later requests send `Connection: close` and close their connection after the response.
