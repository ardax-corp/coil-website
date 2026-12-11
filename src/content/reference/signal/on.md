---
slug: "signal/on"
title: "on"
description: "Run handler each time sig arrives, until Handler::remove."
module: "signal"
kind: "fn"
name: "on"
signature: "fn on(Signal sig, fn(Signal) -> Action handler) -> Result<Handler, SignalError>"
import: "use signal::{on};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/signal.coil#L176"
order: 5
---

Run `handler` each time `sig` arrives, until [`Handler::remove`](/docs/reference/signal/Handler/remove).

The handler runs on a runtime thread of its own, never inside the
interrupted code, so it may allocate, print, take locks and send on
channels. Like a [`thread::spawn`](/docs/reference/thread/spawn) body it sees copies of what it captures
and of the module's `let` values as they were at registration. Its result
says what happens next: [`Action::Continue`](/docs/reference/signal/Action#variant-continue) keeps the program running;
`Action::Exit(code)` and [`Action::Default`](/docs/reference/signal/Action#variant-default) stop it: every running
function returns early at its next call or loop iteration, each runs its
`defer`s, and once `main` has unwound the process ends. A second signal
while it unwinds ends the process at once.

More than one handler may be registered for a signal: they run in
registration order.

## Parameters

| Name | Type |
|------|------|
| `sig` | `Signal` |
| `handler` | `fn(Signal) -> Action` |

## Returns

`Result<Handler, SignalError>`

## Errors

`Err(SignalError::Forbidden)` for a signal that cannot be handled,
`Unsupported` for one this platform does not have, `InUse` when
something else installed a handler for it.

## Examples

```coil
use signal::{Signal, Action};
use io::sync::println;
fn main() {
    signal::on(Signal::Interrupt, fn (Signal s) => Action::Default)?;
    defer { println("cleaned up"); }
    // ... work that Ctrl+C may interrupt ...
}
```

## See also

- [`Handler::remove`](/docs/reference/signal/Handler/remove)
- [`thread::spawn`](/docs/reference/thread/spawn)
- [`signal::Action`](/docs/reference/signal/Action)
- [`from_number`](/docs/reference/signal/from_number): The signal this platform numbers `n`: a named variant when there is one, otherwise `Other(n)`.
- [`on_each`](/docs/reference/signal/on_each): Run `handler` for each of `sigs`, as `on` does for one: the handlers, in the order of `sigs`.
- [`ignore`](/docs/reference/signal/ignore): Remove every handler of `sig`, then let the OS discard it: the program goes on as if it never came.
- [`reset`](/docs/reference/signal/reset): Remove every handler of `sig` and give it its default action back (for `Interrupt` and `Terminate`, ending the program at once).
- [`stopping`](/docs/reference/signal/stopping): Whether a handler stopped the program and it is unwinding: a long computation may check it to end early.
