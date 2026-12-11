---
slug: "cli/cli/term/RawMode/is_active"
package: "cli"
title: "RawMode::is_active"
description: "Whether the terminal is still in raw mode through this handle."
module: "cli::term"
kind: "method"
name: "is_active"
parent: "RawMode"
signature: "pub fn is_active() -> bool"
import: "use cli::term::{RawMode};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/term.coil#L132"
order: 1
---

Whether the terminal is still in raw mode through this handle.

Called on a `RawMode` value as `value.is_active(…)`.

## Returns

`bool`

## See also

- [`RawMode`](/packages/cli/reference/cli/term/RawMode): Raw mode on a terminal.
- [`RawMode::leave`](/packages/cli/reference/cli/term/RawMode/leave): Restore the terminal.
