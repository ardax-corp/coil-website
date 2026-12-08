---
description: "Run a handler on Ctrl+C, SIGTERM or another signal, and stop the program cleanly with every defer run."
---
`signal::on(Signal::Interrupt, handler)` runs `handler` each time the
program gets the signal. The handler's `Action` says what happens next:
`Continue` keeps running; `Exit(code)` and `Default` stop the program.
Every running function returns early, its `defer`s run, and the process
then exits with the code, or ends the way the signal would have ended it
(a shell sees `130` for Ctrl+C). A second signal while the program unwinds
ends it at once.

The handler runs on a runtime thread of its own, never inside the code it
interrupted, and sees copies of what it captures, as a `thread::spawn`
body does. See [Signals](/docs/language/signals) for the whole story,
including child processes. The wasm playground has no signals:
`signal::on` returns `Err(SignalError::Unsupported)`.
