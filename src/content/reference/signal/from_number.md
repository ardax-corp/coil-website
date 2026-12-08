---
slug: "signal/from_number"
title: "from_number"
description: "The signal this platform numbers n: a named variant when there is one, otherwise Other(n)."
module: "signal"
kind: "fn"
name: "from_number"
signature: "fn from_number(int n) -> Signal"
import: "use signal::{from_number};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/signal.coil#L61"
order: 4
---

The signal this platform numbers `n`: a named variant when there is one, otherwise `Other(n)`.

## Parameters

| Name | Type |
|------|------|
| `n` | `int` |

## Returns

`Signal`

## See also

- [`on`](/docs/reference/signal/on): Run `handler` each time `sig` arrives, until `Handler::remove`.
- [`stopping`](/docs/reference/signal/stopping): Whether a handler stopped the program and it is unwinding: a long computation may check it to end early.
