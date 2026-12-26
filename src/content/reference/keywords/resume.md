---
slug: "keywords/resume"
title: "resume"
description: "Each resume of a coroutine<Y, S, R> produces a GeneratorStep<Y, R>. Match both variants when the next step is unknown. A bare return or falling off the end produces Returned(()). Resuming after completion panics. Use done(h) to check a handle before resuming it."
module: "keywords"
kind: "keyword"
name: "resume"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/keywords.md#L944"
order: 38
---

Each resume of a `coroutine<Y, S, R>` produces a [`GeneratorStep<Y, R>`](/docs/reference/prelude/GeneratorStep). Match both variants when the next step is unknown. A bare return or falling off the end produces `Returned(())`. Resuming after completion panics. Use `done(h)` to check a handle before resuming it.

```coil
gen fn steps() {
    yield 10;
    return "done";
}

fn main() {
    let h = steps();
    while !done(h) {
        match resume h {
            GeneratorStep::Yielded(n) => { let item = n; },
            GeneratorStep::Returned(s) => { let result = s; },
        }
    }
}
```

## See also

- [`GeneratorStep`](/docs/reference/prelude/GeneratorStep)
- [`fn`](/docs/reference/keywords/fn): Declares a function, a method, or (written in an expression) an anonymous function.
- [`let`](/docs/reference/keywords/let): Declares a mutable local variable.
- [`mut`](/docs/reference/keywords/mut): Borrows a place instead of copying it: the new name reaches the same object.
- [`const`](/docs/reference/keywords/const): Declares a binding that cannot be reassigned: a local, a module constant, or a class field that is set only by `new`.
- [`static`](/docs/reference/keywords/static): Declares a module-level or class-level slot shared by the whole program, or a method without `self`.
- [`readonly`](/docs/reference/keywords/readonly): A read-only view of a value: nothing reachable through it can be changed.
- [`if`](/docs/reference/keywords/if): Runs a block when a `bool` condition is true.
