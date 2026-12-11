---
slug: "cli/cli/progress/MultiBar/set_total"
package: "cli"
title: "MultiBar::set_total"
description: "Sets line i's total (once a size is known)."
module: "cli::progress"
kind: "method"
name: "set_total"
parent: "MultiBar"
signature: "pub fn set_total(int i, int total)"
import: "use cli::progress::{MultiBar};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/progress.coil#L600"
order: 4
---

Sets line `i`'s total (once a size is known).

Called on a `MultiBar` value as `value.set_total(…)`.

## Parameters

| Name | Type |
|------|------|
| `i` | `int` |
| `total` | `int` |

## See also

- [`MultiBar`](/packages/cli/reference/cli/progress/MultiBar): Several progress lines drawn together as one block on stderr, for work that runs side by side (parallel downloads).
- [`MultiBar::add`](/packages/cli/reference/cli/progress/MultiBar/add): Adds a line for `total` steps (0: a spinner) and returns its index.
- [`MultiBar::add_bytes`](/packages/cli/reference/cli/progress/MultiBar/add_bytes): Adds a line for `total` bytes (0: size unknown yet) and returns its index.
- [`MultiBar::inc`](/packages/cli/reference/cli/progress/MultiBar/inc): Advances line `i` by `n` steps and redraws (throttled).
- [`MultiBar::set`](/packages/cli/reference/cli/progress/MultiBar/set): Sets line `i` to `n` steps done and redraws (throttled).
- [`MultiBar::set_label`](/packages/cli/reference/cli/progress/MultiBar/set_label): Changes line `i`'s label.
- [`MultiBar::done`](/packages/cli/reference/cli/progress/MultiBar/done): Replaces line `i` with `message` for good.
- [`MultiBar::lines`](/packages/cli/reference/cli/progress/MultiBar/lines): The lines as they would be drawn now.
