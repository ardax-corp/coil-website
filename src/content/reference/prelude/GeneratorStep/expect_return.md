---
slug: "prelude/GeneratorStep/expect_return"
title: "GeneratorStep::expect_return"
description: "Returns the completion value. Panics if the generator yielded."
module: "prelude"
kind: "method"
name: "expect_return"
parent: "GeneratorStep"
signature: "pub fn expect_return() -> R"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/prelude/core.coil#L31"
order: 1
---

Returns the completion value. Panics if the generator yielded.

Called on a `GeneratorStep` value as `value.expect_return(…)`.

## Returns

`R`

## See also

- [`GeneratorStep`](/docs/reference/prelude/GeneratorStep): A single resumption either yields an item or returns the final result.
- [`GeneratorStep::expect_yield`](/docs/reference/prelude/GeneratorStep/expect_yield): Returns the yielded item.
