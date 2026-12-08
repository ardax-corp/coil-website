---
slug: "signal/SignalError"
title: "SignalError"
description: "Why a handler could not be registered."
module: "signal"
kind: "enum"
name: "SignalError"
signature: "enum SignalError"
import: "use signal::{SignalError};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/signal.coil#L100"
order: 2
---

Why a handler could not be registered.

## Variants

### `Forbidden` {#variant-forbidden}

The signal cannot be handled: `SIGKILL`, `SIGSTOP`, or a fault
(`SIGSEGV`, `SIGBUS`, `SIGFPE`, `SIGILL`, `SIGTRAP`).

### `Unsupported` {#variant-unsupported}

This platform has no such signal, or no signals at all (wasm).

### `InUse` {#variant-inuse}

Something other than Coil handles the signal (the program that
embeds Coil installed its own handler).

## See also

- [`Signal`](/docs/reference/signal/Signal): A signal a handler can be registered for.
- [`Action`](/docs/reference/signal/Action): What the program does after a handler ran.
