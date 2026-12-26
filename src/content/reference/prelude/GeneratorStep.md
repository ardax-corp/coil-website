---
slug: "prelude/GeneratorStep"
title: "GeneratorStep"
description: "A single resumption either yields an item or returns the final result."
module: "prelude"
kind: "enum"
name: "GeneratorStep"
signature: "enum GeneratorStep<Y, R>"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/core.coil#L16"
order: 7
---

A single resumption either yields an item or returns the final result.

## Variants

### `Yielded(Y)` {#variant-yielded}

### `Returned(R)` {#variant-returned}

## Methods

| Name | Description |
|------|-------------|
| [`expect_yield`](/docs/reference/prelude/GeneratorStep/expect_yield) | Returns the yielded item. |
| [`expect_return`](/docs/reference/prelude/GeneratorStep/expect_return) | Returns the completion value. |

## See also

- [`Option`](/docs/reference/prelude/Option): An optional value: either `Some(value)` or `None`.
- [`Result`](/docs/reference/prelude/Result): The outcome of an operation that can fail: `Ok(value)` or `Err(error)`.
