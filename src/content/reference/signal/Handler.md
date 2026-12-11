---
slug: "signal/Handler"
title: "Handler"
description: "A registered handler; remove unregisters it. Dropping it does not."
module: "signal"
kind: "class"
name: "Handler"
signature: "class Handler"
import: "use signal::{Handler};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/signal.coil#L123"
order: 3
---

A registered handler; [`remove`](/docs/reference/signal/Handler/remove) unregisters it. Dropping it does not.

## Methods

| Name | Description |
|------|-------------|
| [`remove`](/docs/reference/signal/Handler/remove) | Stop running the handler. |

## See also

- [`Handler::remove`](/docs/reference/signal/Handler/remove)
