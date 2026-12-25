---
slug: "prelude/black_box"
title: "black_box"
description: "Returns x unchanged, through a call the optimizer cannot see into."
module: "prelude"
kind: "fn"
name: "black_box"
signature: "fn black_box<T>(T x) -> T"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/prelude.coil#L448"
order: 8
---

Returns `x` unchanged, through a call the optimizer cannot see into.

Use it in benchmarks: in every build profile a pure function called with
constant arguments is computed while compiling, so `fib(30)` would time
nothing. `fib(black_box(30))` runs the call. A function that calls
`black_box` counts as reading host state, so it is never computed at
compile time, hoisted out of a loop or run in parallel automatically.
It takes a value of one word: not a tuple or a two-word [`Result`](/docs/reference/prelude/Result).

## Parameters

| Name | Type |
|------|------|
| `x` | `T` |

## Returns

`T`

## Examples

```coil
use tests::assert;
fn sq(int x) -> int {
    return x * x;
}

fn main() {
    assert!(sq(black_box(7)) == 49);
    assert!(black_box("same") == "same");
}
```

## See also

- [`Result`](/docs/reference/prelude/Result)
