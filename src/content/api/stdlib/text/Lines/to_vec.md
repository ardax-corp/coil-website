---
slug: "stdlib/text/Lines/to_vec"
package: "stdlib"
title: "Lines::to_vec"
description: "Returns the lines not yet stepped over, in order, in a vector."
module: "text"
kind: "method"
name: "to_vec"
parent: "Lines"
signature: "pub fn to_vec() -> Vec<string>"
import: "use text::{Lines};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/81bb4710d9eba48fe45842d633ffabc20c96e8e7/src/text.coil#L519"
order: 0
---

Returns the lines not yet stepped over, in order, in a vector.

Called on a `Lines` value as `value.to_vec(…)`.

## Returns

`Vec<string>`

## Examples

```coil
use text::{Text};
use tests::assert;
let rows = "a\r\nb\n".lines().to_vec();
assert!(rows.len() == 2 && rows[0] == "a" && rows[1] == "b");
```

## See also

- [`Lines`](/packages/stdlib/reference/text/Lines): The lines of a text, one at a time, as [`Text::lines`] gives them.
