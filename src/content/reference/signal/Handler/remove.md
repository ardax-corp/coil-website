---
slug: "signal/Handler/remove"
title: "Handler::remove"
description: "Stop running the handler. When it was the signal's last, the signal gets back the behaviour it had before the first handler."
module: "signal"
kind: "method"
name: "remove"
parent: "Handler"
signature: "pub fn remove()"
import: "use signal::{Handler};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/4e370ed3dd0e02bcb83aa7eb4642ca32b528a65f/compiler/src/prelude/signal.coil#L130"
order: 0
---

Stop running the handler. When it was the signal's last, the signal gets back the behaviour it had before the first handler.

Called on a `Handler` value as `value.remove(…)`.

## See also

- [`Handler`](/docs/reference/signal/Handler): A registered handler; `remove` unregisters it.
