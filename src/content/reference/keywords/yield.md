---
slug: "keywords/yield"
title: "yield"
description: "yield v suspends the generator. Its caller gets GeneratorStep::Yielded(v). When the caller resumes it, the expression evaluates to Some(x) for resume h with x and None for resume h or iteration. A statement yield v; discards that reply."
module: "keywords"
kind: "keyword"
name: "yield"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/keywords.md#L921"
order: 37
---

`yield v` suspends the generator. Its caller gets `GeneratorStep::Yielded(v)`. When the caller resumes it, the expression evaluates to `Some(x)` for `resume h with x` and `None` for `resume h` or iteration. A statement `yield v;` discards that reply.

```coil
gen fn prompt() -> coroutine<string, int, bool> {
    let reply = yield "Continue?";
    return match reply {
        Some(n) => n > 0,
        None => false,
    };
}

fn main() {
    let h = prompt();
    let question = (resume h).expect_yield();
    let accepted = (resume h with 1).expect_return();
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
