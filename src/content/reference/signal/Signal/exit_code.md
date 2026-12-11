---
slug: "signal/Signal/exit_code"
title: "Signal::exit_code"
description: "The exit status a shell reports for a process this signal ended: 128 + number() (130 for Interrupt), or -1 when this platform has no such signal."
module: "signal"
kind: "method"
name: "exit_code"
parent: "Signal"
signature: "pub fn exit_code() -> int"
import: "use signal::{Signal};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/signal.coil#L61"
order: 1
---

The exit status a shell reports for a process this signal ended: `128 + number()` (`130` for [`Interrupt`](/docs/reference/signal/Signal#variant-interrupt)), or `-1` when this platform has no such signal.

Called on a `Signal` value as `value.exit_code(…)`.

## Returns

`int`

## See also

- [`signal::Signal`](/docs/reference/signal/Signal)
- [`Signal::number`](/docs/reference/signal/Signal/number): This platform's number for the signal (`2` for `Interrupt`), or `-1` when it has no such signal.
