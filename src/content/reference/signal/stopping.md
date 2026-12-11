---
slug: "signal/stopping"
title: "stopping"
description: "Whether a handler stopped the program and it is unwinding: a long computation may check it to end early. Calls and loops return early by themselves; this is for code that wants to say why."
module: "signal"
kind: "fn"
name: "stopping"
signature: "fn stopping() -> bool"
import: "use signal::{stopping};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/signal.coil#L270"
order: 9
---

Whether a handler stopped the program and it is unwinding: a long computation may check it to end early. Calls and loops return early by themselves; this is for code that wants to say why.

## Returns

`bool`

## See also

- [`from_number`](/docs/reference/signal/from_number): The signal this platform numbers `n`: a named variant when there is one, otherwise `Other(n)`.
- [`on`](/docs/reference/signal/on): Run `handler` each time `sig` arrives, until `Handler::remove`.
- [`on_each`](/docs/reference/signal/on_each): Run `handler` for each of `sigs`, as `on` does for one: the handlers, in the order of `sigs`.
- [`ignore`](/docs/reference/signal/ignore): Remove every handler of `sig`, then let the OS discard it: the program goes on as if it never came.
- [`reset`](/docs/reference/signal/reset): Remove every handler of `sig` and give it its default action back (for `Interrupt` and `Terminate`, ending the program at once).
