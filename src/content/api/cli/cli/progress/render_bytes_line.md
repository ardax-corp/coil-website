---
slug: "cli/cli/progress/render_bytes_line"
package: "cli"
title: "render_bytes_line"
description: "render_line for a byte count: sizes and rate in binary units, label ▕████▍ ▏ 45% 1.5 MiB/3.2 MiB 2.1 MiB/s ETA 3s."
module: "cli::progress"
kind: "fn"
name: "render_bytes_line"
signature: "fn render_bytes_line( BarStyle st, string label, int current, int total, int elapsed_ms, int cols, ) -> string"
import: "use cli::progress::{render_bytes_line};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/progress.coil#L222"
order: 13
---

[`render_line`](/packages/cli/reference/cli/progress/render_line) for a byte count: sizes and rate in binary units, `label ▕████▍    ▏ 45% 1.5 MiB/3.2 MiB 2.1 MiB/s ETA 3s`.

## Parameters

| Name | Type |
|------|------|
| `st` | `BarStyle` |
| `label` | `string` |
| `current` | `int` |
| `total` | `int` |
| `elapsed_ms` | `int` |
| `cols` | `int` |

## Returns

`string`

## Examples

```coil
use cli::progress::{ascii, render_bytes_line};
use text::{Searchable};
use tests::assert;
let l = render_bytes_line(ascii(), "get", 1048576, 2097152, 1000, 80);
assert!(l.ends_with("] 50% 1.0 MiB/2.0 MiB 1.0 MiB/s ETA 1s"));
```

## See also

- [`cli::progress::render_line`](/packages/cli/reference/cli/progress/render_line)
- [`blocks`](/packages/cli/reference/cli/progress/blocks): Smooth Unicode blocks: `▕██████▍ ▏`.
- [`ascii`](/packages/cli/reference/cli/progress/ascii): Plain ASCII: `[=====> ]`.
- [`render_bar`](/packages/cli/reference/cli/progress/render_bar): The bar itself, `cells` wide inside its ends, for `current` of `total`.
- [`human_bytes`](/packages/cli/reference/cli/progress/human_bytes): A byte count in binary units: `12 B`, `1.5 KiB`, `3.2 GiB` (one decimal below 10, none from 10 up).
- [`human_duration`](/packages/cli/reference/cli/progress/human_duration): A duration in milliseconds, short: `950ms`, `12s`, `3m05s`, `1h02m`.
- [`human_rate`](/packages/cli/reference/cli/progress/human_rate): `12.3k/s`-style count per second; `""` before any time passed.
- [`human_byte_rate`](/packages/cli/reference/cli/progress/human_byte_rate): `12.3 MiB/s`-style bytes per second; `""` before any time passed.
