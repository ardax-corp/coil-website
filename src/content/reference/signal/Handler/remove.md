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
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/signal.coil#L130"
order: 0
---

Stop running the handler. When it was the signal's last, the signal gets back the behaviour it had before the first handler.

Called on a `Handler` value as `value.remove(…)`.

## See also

- [`Handler`](/docs/reference/signal/Handler): A registered handler; `remove` unregisters it.
