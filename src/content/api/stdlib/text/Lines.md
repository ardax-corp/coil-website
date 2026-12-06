---
slug: "stdlib/text/Lines"
package: "stdlib"
title: "Lines"
description: "The lines of a text, one at a time, as [Text::lines] gives them."
module: "text"
kind: "class"
name: "Lines"
signature: "class Lines"
import: "use text::{Lines};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/text.coil#L486"
order: 0
---

The lines of a text, one at a time, as [[`Text::lines`](/packages/stdlib/reference/text/Text/lines)] gives them.

Each line is a piece of the text, read where it lies; call
[[`Lines::to_vec`](/packages/stdlib/reference/text/Lines/to_vec)] for all of them in a vector, to index or count them.

## Methods

| Name | Description |
|------|-------------|
| [`to_vec`](/packages/stdlib/reference/text/Lines/to_vec) | Returns the lines not yet stepped over, in order, in a vector. |

## Trait implementations

- [`Iterator`](/docs/reference/prelude/Iterator) for `Lines`

## Examples

```coil
use text::{Text};
use tests::assert;
let n = 0;
for line in "a\nbb\n".lines() {
    n = n + line.len();
}
assert!(n == 3);
```

## See also

- [`Text::lines`](/packages/stdlib/reference/text/Text/lines)
- [`Lines::to_vec`](/packages/stdlib/reference/text/Lines/to_vec)
- [`Span`](/packages/stdlib/reference/text/Span): A match: the byte offsets `start..end` of the matched text.
