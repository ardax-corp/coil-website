---
slug: "http/http/stream/index"
package: "http"
title: "http::stream"
description: "The http::stream module."
module: "http::stream"
kind: "module"
name: "http::stream"
origin: "package"
auto: false
order: 14
---

Part of the [http](/packages/http) package ([coil-http](https://github.com/ardax-corp/coil-http)), not the compiler or coil-stdlib. Add it to `[dependencies]` in `coil.toml` to use it (see the [package overview](/packages/http)).

Import what you use (`use path::*` is not allowed):

```coil
use http::stream::{BodyStream, zeroed};
```

## Types

| Name | Description |
|------|-------------|
| [`BodyStream`](/packages/http/reference/http/stream/BodyStream) | An HTTP/1.1 response whose body is read piece by piece. |

## Functions

| Name | Description |
|------|-------------|
| [`zeroed`](/packages/http/reference/http/stream/zeroed) | A buffer of `n` zero bytes, for [`BodyStream::read`](/packages/http/reference/http/stream/BodyStream/read). |
