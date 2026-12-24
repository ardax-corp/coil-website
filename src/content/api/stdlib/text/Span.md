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
source: "https://github.com/ardax-corp/coil-stdlib/blob/0181c4aae53defaa0413aa197f5f6ce87e059b40/src/text.coil#L555"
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
