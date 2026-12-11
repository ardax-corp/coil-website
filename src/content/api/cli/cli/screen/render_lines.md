---
slug: "cli/cli/screen/render_lines"
package: "cli"
title: "render_lines"
description: "The buffer as lines of text for printing inline (command output, not a full-screen app): no cursor moves, one \\n-terminated line per row, SGR codes only where the style changes, and each row's trailing unstyled blanks dropped. With ColorLevel::None it is plain text."
module: "cli::screen"
kind: "fn"
name: "render_lines"
signature: "fn render_lines(Buffer b, ColorLevel level) -> string"
import: "use cli::screen::{render_lines};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/screen.coil#L322"
order: 11
---

The buffer as lines of text for printing inline (command output, not a full-screen app): no cursor moves, one `\n`-terminated line per row, SGR codes only where the style changes, and each row's trailing unstyled blanks dropped. With `ColorLevel::None` it is plain text.

## Parameters

| Name | Type |
|------|------|
| `b` | `Buffer` |
| `level` | `ColorLevel` |

## Returns

`string`

## Examples

```coil
use cli::screen::{buffer, render_lines};
use cli::style::plain;
use cli::color::ColorLevel;
use tests::assert;
let b = buffer(10, 2);
b.put(0, 0, "ok", plain());
b.put(2, 1, "x", plain());
assert!(render_lines(b, ColorLevel::None) == "ok\n  x\n");
```

## See also

- [`light_box`](/packages/cli/reference/cli/screen/light_box): Thin lines with square corners: `┌─┐`.
- [`rounded_box`](/packages/cli/reference/cli/screen/rounded_box): Thin lines with rounded corners: `╭─╮`.
- [`heavy_box`](/packages/cli/reference/cli/screen/heavy_box): Thick lines: `┏━┓`.
- [`double_box`](/packages/cli/reference/cli/screen/double_box): Double lines: `╔═╗`.
- [`ascii_box`](/packages/cli/reference/cli/screen/ascii_box): Plain ASCII for terminals without box drawing: `+-+`.
- [`buffer`](/packages/cli/reference/cli/screen/fn.buffer): A `cols` by `rows` buffer of blank cells.
- [`render_diff`](/packages/cli/reference/cli/screen/render_diff): Escapes that turn a terminal showing `prev` into `next` (same size): only changed cells are written, with cursor moves between runs and an SGR change only when the style changes.
- [`render_full`](/packages/cli/reference/cli/screen/render_full): The whole buffer: clear, then every row.
