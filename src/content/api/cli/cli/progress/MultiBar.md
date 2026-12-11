---
slug: "cli/cli/progress/MultiBar"
package: "cli"
title: "MultiBar"
description: "Several progress lines drawn together as one block on stderr, for work that runs side by side (parallel downloads). Each line is a bar (a total above 0) or a spinner (total 0, for work of unknown size); done replaces a line with a final message. The block is redrawn in place, at most every 80ms; with enabled false nothing is written."
module: "cli::progress"
kind: "class"
name: "MultiBar"
signature: "class MultiBar"
import: "use cli::progress::{MultiBar};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/progress.coil#L535"
order: 3
---

Several progress lines drawn together as one block on stderr, for work that runs side by side (parallel downloads). Each line is a bar (a `total` above 0) or a spinner (`total` 0, for work of unknown size); [`done`](/packages/cli/reference/cli/progress/MultiBar/done) replaces a line with a final message. The block is redrawn in place, at most every 80ms; with `enabled` false nothing is written.

## Fields

| Field | Type | Description |
|-------|------|-------------|
| `cols` | `int` | Columns to fit in (the terminal width). |
| `enabled` | `bool` | Draw at all. Pass whether stderr is a terminal. |
| `style` | `BarStyle` | The glyphs of every bar line. |

## Methods

| Name | Description |
|------|-------------|
| [`add`](/packages/cli/reference/cli/progress/MultiBar/add) | Adds a line for `total` steps (0: a spinner) and returns its index. |
| [`add_bytes`](/packages/cli/reference/cli/progress/MultiBar/add_bytes) | Adds a line for `total` bytes (0: size unknown yet) and returns its index. |
| [`inc`](/packages/cli/reference/cli/progress/MultiBar/inc) | Advances line `i` by `n` steps and redraws (throttled). |
| [`set`](/packages/cli/reference/cli/progress/MultiBar/set) | Sets line `i` to `n` steps done and redraws (throttled). |
| [`set_total`](/packages/cli/reference/cli/progress/MultiBar/set_total) | Sets line `i`'s total (once a size is known). |
| [`set_label`](/packages/cli/reference/cli/progress/MultiBar/set_label) | Changes line `i`'s label. |
| [`done`](/packages/cli/reference/cli/progress/MultiBar/done) | Replaces line `i` with `message` for good. |
| [`lines`](/packages/cli/reference/cli/progress/MultiBar/lines) | The lines as they would be drawn now. |
| [`draw`](/packages/cli/reference/cli/progress/MultiBar/draw) | Redraws the block now if enough time passed (or `force`). |
| [`finish`](/packages/cli/reference/cli/progress/MultiBar/finish) | Final redraw; the cursor moves below the block. |

## Examples

```coil
use cli::progress::multi;
use cli::term::{columns, stderr_is_tty};
let m = multi(columns(), stderr_is_tty());
let a = m.add_bytes("coil.tar.gz", 1048576);
let b = m.add("git fetch", 0);
m.inc(a, 65536);
m.done(b, "✓ git fetch");
m.finish();
```

## See also

- [`MultiBar::done`](/packages/cli/reference/cli/progress/MultiBar/done)
- [`BarStyle`](/packages/cli/reference/cli/progress/BarStyle): Bar glyphs.
- [`Bar`](/packages/cli/reference/cli/progress/Bar): A progress bar on stderr that redraws its line in place, at most every 80ms.
- [`Spinner`](/packages/cli/reference/cli/progress/Spinner): A redrawing spinner; call `tick` from the work loop.
