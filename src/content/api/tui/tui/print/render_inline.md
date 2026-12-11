---
slug: "tui/tui/print/render_inline"
package: "tui"
title: "render_inline"
description: "root laid out cols wide, as tall as it measures, and painted into lines of text for printing (see cli::screen::render_lines): styled at level, plain with ColorLevel::None. Timers, focus and input do not apply."
module: "tui::print"
kind: "fn"
name: "render_inline"
signature: "fn render_inline(Node root, int cols, ColorLevel level) -> string"
import: "use tui::print::{render_inline};"
origin: "package"
source: "https://github.com/ardax-corp/coil-tui/blob/f56a1ab057717d0abac9c125e296911dc2ac61f2/src/tui/print.coil#L40"
order: 1
---

`root` laid out `cols` wide, as tall as it measures, and painted into lines of text for printing (see [`cli::screen::render_lines`](/packages/cli/reference/cli/screen/render_lines)): styled at `level`, plain with `ColorLevel::None`. Timers, focus and input do not apply.

## Parameters

| Name | Type |
|------|------|
| `root` | `Node` |
| `cols` | `int` |
| `level` | `ColorLevel` |

## Returns

`string`

## Examples

```coil
use tui::print::render_inline;
use tui::widgets::layout::block;
use tui::widgets::text::text;
use cli::color::ColorLevel;
use tests::assert;
let out = render_inline(block("Status", text("all good")), 20, ColorLevel::None);
assert!(out == "┌ Status ──────────┐\n│all good          │\n└──────────────────┘\n");
```

## See also

- [`cli::screen::render_lines`](/packages/cli/reference/cli/screen/render_lines)
- [`height_of`](/packages/tui/reference/tui/print/height_of): The rows `root` takes when laid out `cols` wide (its measured height, at least 1).
