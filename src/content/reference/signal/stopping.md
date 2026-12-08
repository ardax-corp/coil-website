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
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/signal.coil#L189"
order: 6
---

Whether a handler stopped the program and it is unwinding: a long computation may check it to end early. Calls and loops return early by themselves; this is for code that wants to say why.

## Returns

`bool`

## See also

- [`from_number`](/docs/reference/signal/from_number): The signal this platform numbers `n`: a named variant when there is one, otherwise `Other(n)`.
- [`on`](/docs/reference/signal/on): Run `handler` each time `sig` arrives, until `Handler::remove`.
