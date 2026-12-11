---
slug: "stdlib/text/Span"
package: "stdlib"
title: "Span"
description: "A match: the byte offsets start..end of the matched text."
module: "text"
kind: "class"
name: "Span"
signature: "class Span"
import: "use text::{Span};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/text.coil#L555"
order: 1
---

A match: the byte offsets `start..end` of the matched text.

## Fields

| Field | Type | Description |
|-------|------|-------------|
| `start` | `int` |  |
| `end` | `int` |  |

## See also

- [`Lines`](/packages/stdlib/reference/text/Lines): The lines of a text, one at a time, as [`Text::lines`] gives them.
