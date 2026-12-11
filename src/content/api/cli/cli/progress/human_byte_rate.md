---
slug: "cli/cli/progress/human_byte_rate"
package: "cli"
title: "human_byte_rate"
description: "12.3 MiB/s-style bytes per second; \"\" before any time passed."
module: "cli::progress"
kind: "fn"
name: "human_byte_rate"
signature: "fn human_byte_rate(int bytes, int elapsed_ms) -> string"
import: "use cli::progress::{human_byte_rate};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/progress.coil#L179"
order: 10
---

`12.3 MiB/s`-style bytes per second; `""` before any time passed.

## Parameters

| Name | Type |
|------|------|
| `bytes` | `int` |
| `elapsed_ms` | `int` |

## Returns

`string`

## Examples

```coil
use cli::progress::human_byte_rate;
use tests::assert;
assert!(human_byte_rate(3145728, 1000) == "3.0 MiB/s");
assert!(human_byte_rate(100, 0) == "");
```

## See also

- [`blocks`](/packages/cli/reference/cli/progress/blocks): Smooth Unicode blocks: `▕██████▍ ▏`.
- [`ascii`](/packages/cli/reference/cli/progress/ascii): Plain ASCII: `[=====> ]`.
- [`render_bar`](/packages/cli/reference/cli/progress/render_bar): The bar itself, `cells` wide inside its ends, for `current` of `total`.
- [`human_bytes`](/packages/cli/reference/cli/progress/human_bytes): A byte count in binary units: `12 B`, `1.5 KiB`, `3.2 GiB` (one decimal below 10, none from 10 up).
- [`human_duration`](/packages/cli/reference/cli/progress/human_duration): A duration in milliseconds, short: `950ms`, `12s`, `3m05s`, `1h02m`.
- [`human_rate`](/packages/cli/reference/cli/progress/human_rate): `12.3k/s`-style count per second; `""` before any time passed.
- [`eta_ms`](/packages/cli/reference/cli/progress/eta_ms): Remaining time estimate in ms, or -1 when it cannot be told yet.
- [`render_line`](/packages/cli/reference/cli/progress/render_line): A whole progress line, at most `cols` columns: `label ▕████▍ ▏ 45% 450/1000 1.2k/s ETA 3s`.
