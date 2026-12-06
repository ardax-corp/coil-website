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
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/text.coil#L553"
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
