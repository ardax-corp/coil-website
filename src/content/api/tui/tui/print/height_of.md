---
slug: "tui/tui/print/height_of"
package: "tui"
title: "height_of"
description: "The rows root takes when laid out cols wide (its measured height, at least 1)."
module: "tui::print"
kind: "fn"
name: "height_of"
signature: "fn height_of(Node root, int cols) -> int"
import: "use tui::print::{height_of};"
origin: "package"
source: "https://github.com/ardax-corp/coil-tui/blob/f56a1ab057717d0abac9c125e296911dc2ac61f2/src/tui/print.coil#L16"
order: 0
---

The rows `root` takes when laid out `cols` wide (its measured height, at least 1).

## Parameters

| Name | Type |
|------|------|
| `root` | `Node` |
| `cols` | `int` |

## Returns

`int`

## See also

- [`render_inline`](/packages/tui/reference/tui/print/render_inline): `root` laid out `cols` wide, as tall as it measures, and painted into lines of text for printing (see `cli::screen::render_lines`): styled at `level`, plain with `ColorLevel::None`.
