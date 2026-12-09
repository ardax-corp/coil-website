---
slug: "signal/index"
title: "signal"
description: "Run a handler on Ctrl+C, SIGTERM or another signal, and stop the program cleanly with every defer run."
module: "signal"
kind: "module"
name: "signal"
origin: "embedded"
auto: false
order: 24
---

`signal::on(Signal::Interrupt, handler)` runs `handler` each time the
program gets the signal. The handler's [`Action`](/docs/reference/signal/Action) says what happens next:
`Continue` keeps running; `Exit(code)` and `Default` stop the program.
Every running function returns early, its `defer`s run, and the process
then exits with the code, or ends the way the signal would have ended it
(a shell sees `130` for Ctrl+C). A second signal while the program unwinds
ends it at once.

The handler runs on a runtime thread of its own, never inside the code it
interrupted, and sees copies of what it captures, as a [`thread::spawn`](/docs/reference/thread/spawn)
body does. See [Signals](/docs/language/signals) for the whole story,
including child processes. The wasm playground has no signals:
[`signal::on`](/docs/reference/signal/on) returns `Err(SignalError::Unsupported)`.

Written in Coil and shipped inside the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use signal::{Signal, Action};
```

## Types

| Name | Description |
|------|-------------|
| [`Signal`](/docs/reference/signal/Signal) | A signal a handler can be registered for. |
| [`Action`](/docs/reference/signal/Action) | What the program does after a handler ran. |
| [`SignalError`](/docs/reference/signal/SignalError) | Why a handler could not be registered. |
| [`Handler`](/docs/reference/signal/Handler) | A registered handler; `remove` unregisters it. |

## Functions

| Name | Description |
|------|-------------|
| [`from_number`](/docs/reference/signal/from_number) | The signal this platform numbers `n`: a named variant when there is one, otherwise `Other(n)`. |
| [`on`](/docs/reference/signal/on) | Run `handler` each time `sig` arrives, until [`Handler::remove`](/docs/reference/signal/Handler/remove). |
| [`on_each`](/docs/reference/signal/on_each) | Run `handler` for each of `sigs`, as [`on`](/docs/reference/signal/on) does for one: the handlers, in the order of `sigs`. |
| [`ignore`](/docs/reference/signal/ignore) | Remove every handler of `sig`, then let the OS discard it: the program goes on as if it never came. |
| [`reset`](/docs/reference/signal/reset) | Remove every handler of `sig` and give it its default action back (for `Interrupt` and `Terminate`, ending the program at once). |
| [`stopping`](/docs/reference/signal/stopping) | Whether a handler stopped the program and it is unwinding: a long computation may check it to end early. |
