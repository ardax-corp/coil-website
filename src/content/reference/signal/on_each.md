---
slug: "signal/on_each"
title: "on_each"
description: "Run handler for each of sigs, as on does for one: the handlers, in the order of sigs. When one cannot be registered, the ones before it are removed again and its error is returned."
module: "signal"
kind: "fn"
name: "on_each"
signature: "fn on_each(Vec<Signal> sigs, fn(Signal) -> Action handler) -> Result<Vec<Handler>, SignalError>"
import: "use signal::{on_each};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/signal.coil#L207"
order: 6
---

Run `handler` for each of `sigs`, as [`on`](/docs/reference/signal/on) does for one: the handlers, in the order of `sigs`. When one cannot be registered, the ones before it are removed again and its error is returned.

## Parameters

| Name | Type |
|------|------|
| `sigs` | `Vec<Signal>` |
| `handler` | `fn(Signal) -> Action` |

## Returns

`Result<Vec<Handler>, SignalError>`

## Errors

As [`on`](/docs/reference/signal/on), for the first signal that fails.

## Examples

```coil
use signal::{Signal, Action};
fn main() {
    signal::on_each([Signal::Interrupt, Signal::Terminate], fn (Signal s) => Action::Exit(0))?;
}
```

## See also

- [`signal::on`](/docs/reference/signal/on)
- [`from_number`](/docs/reference/signal/from_number): The signal this platform numbers `n`: a named variant when there is one, otherwise `Other(n)`.
- [`ignore`](/docs/reference/signal/ignore): Remove every handler of `sig`, then let the OS discard it: the program goes on as if it never came.
- [`reset`](/docs/reference/signal/reset): Remove every handler of `sig` and give it its default action back (for `Interrupt` and `Terminate`, ending the program at once).
- [`stopping`](/docs/reference/signal/stopping): Whether a handler stopped the program and it is unwinding: a long computation may check it to end early.
