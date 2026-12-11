---
slug: "tui/tui/print/index"
package: "tui"
title: "tui::print"
description: "The tui::print module."
module: "tui::print"
kind: "module"
name: "tui::print"
origin: "package"
auto: false
order: 5
---

Part of the [tui](/packages/tui) package ([coil-tui](https://github.com/ardax-corp/coil-tui)), not the compiler or coil-stdlib. Add it to `[dependencies]` in `coil.toml` to use it (see the [package overview](/packages/tui)).

Import what you use (`use path::*` is not allowed):

```coil
use tui::print::{height_of, render_inline};
```

## Functions

| Name | Description |
|------|-------------|
| [`height_of`](/packages/tui/reference/tui/print/height_of) | The rows `root` takes when laid out `cols` wide (its measured height, at least 1). |
| [`render_inline`](/packages/tui/reference/tui/print/render_inline) | `root` laid out `cols` wide, as tall as it measures, and painted into lines of text for printing (see [`cli::screen::render_lines`](/packages/cli/reference/cli/screen/render_lines)): styled at `level`, plain with `ColorLevel::None`. |
