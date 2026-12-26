---
slug: "prelude/GeneratorStep/expect_yield"
title: "GeneratorStep::expect_yield"
description: "Returns the yielded item. Panics if the generator finished."
module: "prelude"
kind: "method"
name: "expect_yield"
parent: "GeneratorStep"
signature: "pub fn expect_yield() -> Y"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/core.coil#L23"
order: 0
---

Returns the yielded item. Panics if the generator finished.

Called on a `GeneratorStep` value as `value.expect_yield(…)`.

## Returns

`Y`

## See also

- [`GeneratorStep`](/docs/reference/prelude/GeneratorStep): A single resumption either yields an item or returns the final result.
- [`GeneratorStep::expect_return`](/docs/reference/prelude/GeneratorStep/expect_return): Returns the completion value.
