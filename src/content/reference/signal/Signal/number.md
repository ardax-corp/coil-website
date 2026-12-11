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
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/signal.coil#L41"
order: 0
---

This platform's number for the signal (`2` for [`Interrupt`](/docs/reference/signal/Signal#variant-interrupt)), or `-1` when it has no such signal.

Called on a `Signal` value as `value.number(…)`.

## Returns

`int`

## See also

- [`signal::Signal`](/docs/reference/signal/Signal)
- [`Signal::exit_code`](/docs/reference/signal/Signal/exit_code): The exit status a shell reports for a process this signal ended: `128 + number()` (`130` for `Interrupt`), or `-1` when this platform has no such signal.
