---
slug: "cli/cli/progress/MultiBar/set"
package: "cli"
title: "MultiBar::set"
description: "Sets line i to n steps done and redraws (throttled)."
module: "cli::progress"
kind: "method"
name: "set"
parent: "MultiBar"
signature: "pub fn set(int i, int n)"
import: "use cli::progress::{MultiBar};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/progress.coil#L594"
order: 3
---

Sets line `i` to `n` steps done and redraws (throttled).

Called on a `MultiBar` value as `value.set(…)`.

## Parameters

| Name | Type |
|------|------|
| `i` | `int` |
| `n` | `int` |

## See also

- [`MultiBar`](/packages/cli/reference/cli/progress/MultiBar): Several progress lines drawn together as one block on stderr, for work that runs side by side (parallel downloads).
- [`MultiBar::add`](/packages/cli/reference/cli/progress/MultiBar/add): Adds a line for `total` steps (0: a spinner) and returns its index.
- [`MultiBar::add_bytes`](/packages/cli/reference/cli/progress/MultiBar/add_bytes): Adds a line for `total` bytes (0: size unknown yet) and returns its index.
- [`MultiBar::inc`](/packages/cli/reference/cli/progress/MultiBar/inc): Advances line `i` by `n` steps and redraws (throttled).
- [`MultiBar::set_total`](/packages/cli/reference/cli/progress/MultiBar/set_total): Sets line `i`'s total (once a size is known).
- [`MultiBar::set_label`](/packages/cli/reference/cli/progress/MultiBar/set_label): Changes line `i`'s label.
- [`MultiBar::done`](/packages/cli/reference/cli/progress/MultiBar/done): Replaces line `i` with `message` for good.
- [`MultiBar::lines`](/packages/cli/reference/cli/progress/MultiBar/lines): The lines as they would be drawn now.
