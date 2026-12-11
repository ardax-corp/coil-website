---
slug: "cli/cli/progress/MultiBar/add_bytes"
package: "cli"
title: "MultiBar::add_bytes"
description: "Adds a line for total bytes (0: size unknown yet) and returns its index."
module: "cli::progress"
kind: "method"
name: "add_bytes"
parent: "MultiBar"
signature: "pub fn add_bytes(string label, int total) -> int"
import: "use cli::progress::{MultiBar};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/progress.coil#L581"
order: 1
---

Adds a line for `total` bytes (0: size unknown yet) and returns its index.

Called on a `MultiBar` value as `value.add_bytes(…)`.

## Parameters

| Name | Type |
|------|------|
| `label` | `string` |
| `total` | `int` |

## Returns

`int`

## See also

- [`MultiBar`](/packages/cli/reference/cli/progress/MultiBar): Several progress lines drawn together as one block on stderr, for work that runs side by side (parallel downloads).
- [`MultiBar::add`](/packages/cli/reference/cli/progress/MultiBar/add): Adds a line for `total` steps (0: a spinner) and returns its index.
- [`MultiBar::inc`](/packages/cli/reference/cli/progress/MultiBar/inc): Advances line `i` by `n` steps and redraws (throttled).
- [`MultiBar::set`](/packages/cli/reference/cli/progress/MultiBar/set): Sets line `i` to `n` steps done and redraws (throttled).
- [`MultiBar::set_total`](/packages/cli/reference/cli/progress/MultiBar/set_total): Sets line `i`'s total (once a size is known).
- [`MultiBar::set_label`](/packages/cli/reference/cli/progress/MultiBar/set_label): Changes line `i`'s label.
- [`MultiBar::done`](/packages/cli/reference/cli/progress/MultiBar/done): Replaces line `i` with `message` for good.
- [`MultiBar::lines`](/packages/cli/reference/cli/progress/MultiBar/lines): The lines as they would be drawn now.
