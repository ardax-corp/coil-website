---
slug: "stdlib/collections/ring/index"
package: "stdlib"
title: "collections::ring"
description: "The collections::ring module."
module: "collections::ring"
kind: "module"
name: "collections::ring"
origin: "stdlib"
auto: false
order: 10
---

Part of [coil-stdlib](/packages/stdlib), not the compiler. spool projects declare it as their `stdlib` dependency (`spool new` adds it); with plain `coil`, pass `--root` with the `src` of a coil-stdlib checkout.

Import what you use (`use path::*` is not allowed):

```coil
use collections::ring::{Ring};
```

## Types

| Name | Description |
|------|-------------|
| [`Ring`](/packages/stdlib/reference/collections/ring/Ring) | A fixed-size queue that one thread writes and another reads without a lock, a wait or an allocation: the hand-off between a game thread and a realtime audio callback, say. |
