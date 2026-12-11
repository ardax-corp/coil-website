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
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/signal.coil#L72"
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
- [`on_each`](/docs/reference/signal/on_each): Run `handler` for each of `sigs`, as `on` does for one: the handlers, in the order of `sigs`.
- [`ignore`](/docs/reference/signal/ignore): Remove every handler of `sig`, then let the OS discard it: the program goes on as if it never came.
- [`reset`](/docs/reference/signal/reset): Remove every handler of `sig` and give it its default action back (for `Interrupt` and `Terminate`, ending the program at once).
- [`stopping`](/docs/reference/signal/stopping): Whether a handler stopped the program and it is unwinding: a long computation may check it to end early.
