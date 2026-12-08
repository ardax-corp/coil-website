---
slug: "signal/Signal/number"
title: "Signal::number"
description: "This platform's number for the signal (2 for Interrupt), or -1 when it has no such signal."
module: "signal"
kind: "method"
name: "number"
parent: "Signal"
signature: "pub fn number() -> int"
import: "use signal::{Signal};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/signal.coil#L41"
order: 0
---

This platform's number for the signal (`2` for [`Interrupt`](/docs/reference/signal/Signal#variant-interrupt)), or `-1` when it has no such signal.

Called on a `Signal` value as `value.number(…)`.

## Returns

`int`

## See also

- [`signal::Signal`](/docs/reference/signal/Signal)
