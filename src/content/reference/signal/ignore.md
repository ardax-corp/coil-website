---
slug: "signal/ignore"
title: "ignore"
description: "Remove every handler of sig, then let the OS discard it: the program goes on as if it never came. Signal::Child ignored on Unix also means ended children are not kept for process::Child::wait."
module: "signal"
kind: "fn"
name: "ignore"
signature: "fn ignore(Signal sig) -> Result<unit, SignalError>"
import: "use signal::{ignore};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/signal.coil#L231"
order: 7
---

Remove every handler of `sig`, then let the OS discard it: the program goes on as if it never came. [`Signal::Child`](/docs/reference/signal/Signal#variant-child) ignored on Unix also means ended children are not kept for [`process::Child::wait`](/docs/reference/process/Child/wait).

## Parameters

| Name | Type |
|------|------|
| `sig` | `Signal` |

## Returns

`Result<unit, SignalError>`

## Errors

As [`on`](/docs/reference/signal/on): `Forbidden`, `Unsupported`, or `InUse` when something other
than Coil handles the signal.

## See also

- [`signal::Signal`](/docs/reference/signal/Signal)
- [`Child::wait`](/docs/reference/process/Child/wait)
- [`signal::on`](/docs/reference/signal/on)
- [`from_number`](/docs/reference/signal/from_number): The signal this platform numbers `n`: a named variant when there is one, otherwise `Other(n)`.
- [`on_each`](/docs/reference/signal/on_each): Run `handler` for each of `sigs`, as `on` does for one: the handlers, in the order of `sigs`.
- [`reset`](/docs/reference/signal/reset): Remove every handler of `sig` and give it its default action back (for `Interrupt` and `Terminate`, ending the program at once).
- [`stopping`](/docs/reference/signal/stopping): Whether a handler stopped the program and it is unwinding: a long computation may check it to end early.
