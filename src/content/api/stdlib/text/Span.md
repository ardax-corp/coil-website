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
source: "https://github.com/ardax-corp/coil-stdlib/blob/859519b750b0a81ce538e3a88aac4e2e55cda7bd/src/text.coil#L555"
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
