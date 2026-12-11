---
slug: "signal/reset"
title: "reset"
description: "Remove every handler of sig and give it its default action back (for Interrupt and Terminate, ending the program at once)."
module: "signal"
kind: "fn"
name: "reset"
signature: "fn reset(Signal sig) -> Result<unit, SignalError>"
import: "use signal::{reset};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/signal.coil#L241"
order: 8
---

Remove every handler of `sig` and give it its default action back (for `Interrupt` and `Terminate`, ending the program at once).

## Parameters

| Name | Type |
|------|------|
| `sig` | `Signal` |

## Returns

`Result<unit, SignalError>`

## Errors

As [`ignore`](/docs/reference/signal/ignore).

## See also

- [`signal::ignore`](/docs/reference/signal/ignore)
- [`from_number`](/docs/reference/signal/from_number): The signal this platform numbers `n`: a named variant when there is one, otherwise `Other(n)`.
- [`on`](/docs/reference/signal/on): Run `handler` each time `sig` arrives, until `Handler::remove`.
- [`on_each`](/docs/reference/signal/on_each): Run `handler` for each of `sigs`, as `on` does for one: the handlers, in the order of `sigs`.
- [`stopping`](/docs/reference/signal/stopping): Whether a handler stopped the program and it is unwinding: a long computation may check it to end early.
