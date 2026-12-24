---
slug: "keywords/with"
title: "with"
description: "Start a generator with resume h. Once it has yielded, resume h with x delivers Some(x) to the suspended yield. Sending before the first yield panics. When the protocol guarantees a particular step, expect_yield() and expect_return() extract its payload and panic on the other variant."
module: "keywords"
kind: "keyword"
name: "with"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/keywords.md#L968"
order: 39
---

Start a generator with `resume h`. Once it has yielded, `resume h with x` delivers `Some(x)` to the suspended yield. Sending before the first yield panics. When the protocol guarantees a particular step, `expect_yield()` and `expect_return()` extract its payload and panic on the other variant.

```coil
gen fn adder() -> coroutine<int, int, int> {
    let n = yield 0;
    return n.unwrap_or(0) + 1;
}

fn main() {
    let h = adder();
    resume h;
    let six = (resume h with 5).expect_return();
}
```

## See also

- [`fn`](/docs/reference/keywords/fn): Declares a function, a method, or (written in an expression) an anonymous function.
- [`let`](/docs/reference/keywords/let): Declares a mutable local variable.
- [`mut`](/docs/reference/keywords/mut): Borrows a place instead of copying it: the new name reaches the same object.
- [`const`](/docs/reference/keywords/const): Declares a binding that cannot be reassigned: a local, a module constant, or a class field that is set only by `new`.
- [`static`](/docs/reference/keywords/static): Declares a module-level or class-level slot shared by the whole program, or a method without `self`.
- [`readonly`](/docs/reference/keywords/readonly): A read-only view of a value: nothing reachable through it can be changed.
- [`if`](/docs/reference/keywords/if): Runs a block when a `bool` condition is true.
- [`else`](/docs/reference/keywords/else): Introduces the branch of an `if` that runs when its condition is false (or its pattern does not match).
