---
slug: "signal/Action"
title: "Action"
description: "What the program does after a handler ran."
module: "signal"
kind: "enum"
name: "Action"
signature: "enum Action"
import: "use signal::{Action};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/signal.coil#L87"
order: 1
---

What the program does after a handler ran.

## Variants

### `Continue` {#variant-continue}

Keep running, as if the signal had not come.

### `Exit(int)` {#variant-exit}

Stop: every running function returns early, its `defer`s run, and
the process exits with this code once `main` has unwound.

### `Default` {#variant-default}

Stop as [`Exit`](/docs/reference/signal/Action#variant-exit) does, then end the process the way the signal ends
it without a handler (a shell sees `130` for Ctrl+C).

## See also

- [`Signal`](/docs/reference/signal/Signal): A signal a handler can be registered for.
- [`SignalError`](/docs/reference/signal/SignalError): Why a handler could not be registered.
