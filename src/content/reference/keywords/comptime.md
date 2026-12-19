---
slug: "keywords/comptime"
title: "comptime"
description: "Computes an expression while compiling; the program gets its value."
module: "keywords"
kind: "keyword"
name: "comptime"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/keywords.md#L409"
order: 17
---

Computes an expression while compiling; the program gets its value.

`comptime e` binds like unary `-`: `comptime f(x) + 1` adds at run time, so
write `comptime (a + b)` for a whole expression. The expression follows the
rules of a `const`: it may call any function, but must not read or change a
`static let`, may do IO only as `--comptime-read`, `--comptime-write`,
`--comptime-env` and `--comptime-net` allow, and cannot
use local variables or parameters. A panic or a value with no compile-time
form (a function, a handle) is a compile error. Each `comptime` expression is computed once and shared by every use.

```coil
fn sq(int x) -> int {
    return x * x;
}

fn main() {
    let a = comptime sq(12); // 144, computed while compiling
    let b = comptime sq(2) + 1; // 5: the `+ 1` runs in the program
}
```

Inside a function, `comptime { … }` is a block computed the same way: the
value it returns takes its place. It follows the same rules, so it cannot
use the function's parameters or local variables.

```coil
fn sq(int x) -> int {
    return x * x;
}

fn main() {
    let n = comptime {
        let base = sq(3);
        return base * 4; // 36, computed while compiling
    };
}
```

At the top level, `comptime { … }` is a block that returns `Code`: the
declarations it generates replace it. It runs before the module is checked,
so it may only call code from other modules, and it gets the same IO grants.

```coil
use macro::raw;

comptime {
    return raw("fn answer() -> int {\n    return 42;\n}\n");
}

fn main() {
    let a = answer(); // 42
}
```

`comptime if COND { … } else if COND { … } else { … }` compiles only the
branch whose condition holds for the build target. The condition reads the
[`target`](/docs/reference/target) module ([`target::os()`](/docs/reference/target/os), [`target::arch()`](/docs/reference/target/arch), [`target::family()`](/docs/reference/target/family),
[`target::env()`](/docs/reference/target/env), [`target::pointer_width()`](/docs/reference/target/pointer_width), [`target::endian()`](/docs/reference/target/endian),
`target::defined("name")`, `target::value("name")`) with literals, `==`,
`!=`, `&&`, `||`, `!` and parentheses. At the top level the branches hold
declarations; in a body, statements. The taken branch's items take the
`comptime if`'s place, with no scope of their own; the other branches must
parse, but nothing in them is resolved or checked, so they may use what only
another target has. The facts are the compiler's host unless `coil package
--target` names another triple; `--define name[=value]` sets the names.

```coil
use target;

comptime if target::family() == "windows" {
    fn separator() -> string {
        return "\\";
    }
} else {
    fn separator() -> string {
        return "/";
    }
}

fn main() {
    comptime if target::defined("verbose") {
        let level = 2;
    } else {
        let level = 0;
    }
    let s = separator();
}
```

## See also

- [`target`](/docs/reference/target)
- [`target::os`](/docs/reference/target/os)
- [`target::arch`](/docs/reference/target/arch)
- [`target::family`](/docs/reference/target/family)
- [`target::env`](/docs/reference/target/env)
- [`target::pointer_width`](/docs/reference/target/pointer_width)
- [`target::endian`](/docs/reference/target/endian)
- [`fn`](/docs/reference/keywords/fn): Declares a function, a method, or (written in an expression) an anonymous function.
