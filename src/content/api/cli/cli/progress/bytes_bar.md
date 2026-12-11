---
slug: "cli/cli/progress/bytes_bar"
package: "cli"
title: "bytes_bar"
description: "A bar for a download or copy of total bytes (see render_bytes_line), otherwise as bar."
module: "cli::progress"
kind: "fn"
name: "bytes_bar"
signature: "fn bytes_bar(int total, int cols, bool enabled) -> Bar"
import: "use cli::progress::{bytes_bar};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/progress.coil#L368"
order: 18
---

A bar for a download or copy of `total` bytes (see [`render_bytes_line`](/packages/cli/reference/cli/progress/render_bytes_line)), otherwise as [`bar`](/packages/cli/reference/cli/progress/fn.bar).

## Parameters

| Name | Type |
|------|------|
| `total` | `int` |
| `cols` | `int` |
| `enabled` | `bool` |

## Returns

`Bar`

## See also

- [`cli::progress::render_bytes_line`](/packages/cli/reference/cli/progress/render_bytes_line)
- [`cli::progress::bar`](/packages/cli/reference/cli/progress/fn.bar)
- [`blocks`](/packages/cli/reference/cli/progress/blocks): Smooth Unicode blocks: `▕██████▍ ▏`.
- [`ascii`](/packages/cli/reference/cli/progress/ascii): Plain ASCII: `[=====> ]`.
- [`render_bar`](/packages/cli/reference/cli/progress/render_bar): The bar itself, `cells` wide inside its ends, for `current` of `total`.
- [`human_bytes`](/packages/cli/reference/cli/progress/human_bytes): A byte count in binary units: `12 B`, `1.5 KiB`, `3.2 GiB` (one decimal below 10, none from 10 up).
- [`human_duration`](/packages/cli/reference/cli/progress/human_duration): A duration in milliseconds, short: `950ms`, `12s`, `3m05s`, `1h02m`.
- [`human_rate`](/packages/cli/reference/cli/progress/human_rate): `12.3k/s`-style count per second; `""` before any time passed.
