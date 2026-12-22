---
title: Modules
description: "How Coil maps files to modules, the use and mod syntax, re-exports with pub use, how an import path is resolved against the search roots, the prelude, and the related errors."
---

# Modules

A module is a `.coil` file. Its path below a search root is its name, and
`use` imports names from it, and `pub use` re-exports them. There are no
module declarations, no export lists and no wildcard imports. For a gentler introduction, see
[chapter 9 of the tutorial](/docs/manual/tutorial/09-modules).

## Module names

The name of a module is its file path relative to the search root it was
found in, without `.coil`, with `/` replaced by `::`:

| File (root `src/`) | Module |
|--------------------|--------|
| `src/money.coil` | `money` |
| `src/store/item.coil` | `store::item` |
| `src/store/item/price.coil` | `store::item::price` |

`store/` and `store.coil` can both exist: `store.coil` is the module `store`,
and the directory holds its submodules.

The entry file, the one passed to `coil` or named in `[entry]` of
`coil.toml`, is the root of the program; it is not imported by other
modules.

## Search roots

Paths are resolved against an ordered list of roots:

1. `src/` under the current working directory, always first;
2. each `--root DIR`, in the order given.

[spool](/packages/spool) passes `--root` for the project's `[module] roots`
and each dependency as a package (see [Packages](#packages)). When running `coil` yourself, pass
the stdlib with `--root ~/coil-stdlib/src` (or wherever it is checked out).

The compiler's built-in modules (`io`, `string`, `env`, `thread`, `gc`,
`clock`, `ffi`, `macro`, `task`, …) do not live on disk and need no root.
Each is listed in the [reference](/docs/reference#ref-builtin).

## use

```text
use_stmt  ::= 'pub'? 'use' path '::' '{' item (',' item)* ','? '}' ';'
            | 'pub'? 'use' path ('as' IDENT)? ';'
path      ::= IDENT ('::' IDENT)*
item      ::= IDENT ('as' IDENT)?
```

| Form | Imports |
|------|---------|
| `use money::{format_cents};` | `format_cents` from module `money` |
| `use money::{format_cents, CURRENCY};` | several names |
| `use conv::{parse_int as to_int};` | `parse_int`, bound locally as `to_int` |
| `use store::item::Item;` | one name, without braces |
| `use tests::assert;` | a macro (called as `assert!(…)`) |

Any top-level item can be imported: functions, classes, enums, traits,
type aliases, constants, statics and macros. Imports are local to the file;
importing a name in one module does not make it visible in another, unless
the module re-exports it with [`pub use`](#re-exports).

`use path::*;` is always an error (`E0124`). List the names.

### Name conflicts

A local name can be bound by one import only. Importing two different items
under the same name is an error, whether in one `use` or two; rename one
with `as`:

```coil ignore
use json::{parse};
use toml::{parse};              // error E0133: `parse` is imported twice
use toml::{parse as parse_toml}; // fine
```

Importing the same item twice under the same name is allowed.

An import also cannot take the name of an item the module declares itself;
the local item does not shadow it:

```coil ignore
use json::{parse};
fn parse(string s) -> int { return s.len(); } // error E0133: `parse` is both imported and declared here
```

## Re-exports

`pub use` imports a name and also makes it an item of the module, so other
modules can import it from there. A library can keep its code in several
files and still offer one path to import from:

```coil ignore
// src/shapes/circle.coil
class Circle {
    pub r: int,
}

// src/shapes.coil
pub use shapes::circle::Circle;
pub use shapes::square::{Square, area as square_area};

// src/main.coil
use shapes::{Circle, square_area};
```

Every kind of item can be re-exported, under its own name or a new one
(`as`), and a re-exported name can be re-exported again. Importing it is the
same as importing the item from the module that declares it: `use
shapes::Circle` and `use shapes::circle::Circle` name the same class.

A plain `use` stays private. Importing a name that a module only imports is
an error (`E0100`), and its help names the module to import it from:

```text
Error: [E0100] module `shapes` has no item `Triangle`
Help: `shapes` imports `Triangle` from `shapes::triangle` without re-exporting it: import it from `shapes::triangle`, or write `pub use` in `shapes` to re-export it
```

`pub use` belongs at the top level of a module; inside a function it is a
parse error. A qualified path follows a re-export the same way `use` does:
after `mod shapes;`, `shapes::Circle` names the class `shapes::circle`
declares, whether you call through it, construct it (`new shapes::Circle(1)`),
write it as a type, or name an enum's variant through it in an expression or
a pattern. A re-export's alias works there too: `shapes::square_area(2)`
calls `shapes::square::area`.

## How a path is resolved

For `use a::b::{c}`, each root is tried in order, and within a root:

1. `a/b/c.coil`: a module named `a::b::c`, from which `c` is imported;
2. `a/b.coil`: the module `a::b`, which declares `c`.

The first file found wins, and a later root is only consulted when an
earlier one has neither file. Because `src/` comes first, a project module
shadows a stdlib or dependency module of the same name.

| `use` | Files tried (root `src/`) |
|-------|---------------------------|
| `use money::{format_cents}` | `src/money/format_cents.coil`, `src/money.coil` |
| `use store::item::{Item}` | `src/store/item/Item.coil`, `src/store/item.coil` |
| `use io::{open}` | none: `io` is built in |

Avoid keeping an item both in its own file (`a/b/c.coil`) and inside the
module file (`a/b.coil`): the separate file wins.

Sources used to be `.hy` files. Coil still reads that extension for now, so a
package that has not renamed its files keeps working: each file above is
tried as `.coil` first and then as `.hy` (`a/b/c.coil`, `a/b/c.hy`,
`a/b.coil`, `a/b.hy`). Support for `.hy` will be removed; rename your files
to `.coil`. `coil fmt src tests` does it, formatting each file as it moves.

## Import cycles

Modules cannot import each other, directly or through other modules. Each
module is checked after the modules it imports, so in `a -> b -> a` neither
can come first. Such a program is one error, at the import that starts the
cycle (`E0154`):

```text
Error: [E0154] import cycle: `ca -> cb -> ca`
```

Move what the modules share into a module of its own that each of them
imports: if `ca` defines `Box1` and needs `twice` from `cb`, and `twice`
takes a `Box1`, put `Box1` in a third module that both `ca` and `cb` import.
A `mod` declaration counts as an import here too.

## mod

`mod name;` loads a module without importing any names from it. Its
functions can then be called with their qualified name:

```coil ignore
mod money;

fn main() {
    let text = money::format_cents(250);
}
```

Prefer `use`, which says exactly which names a file depends on.

## The prelude

Every file starts with the [prelude](/docs/reference/prelude) in scope:
`Option`, `Result`, `Vec`, `Range`, iterators, the operator traits from
[`prelude::ops`](/docs/reference/prelude/ops), and the linear-algebra helpers
from [`prelude::math`](/docs/reference/prelude/math). Nothing else is implicit:
float functions such as `sin` come from the standard library's
[`math`](/packages/stdlib/reference/math) module (`use math::{sin};`).

A name you declare or import takes precedence over a prelude function of
the same name; to keep both, import the prelude one under another name
(`use prelude::math::dot as pdot;`). To declare your own trait or enum with
a prelude name such as `Eq` or `Option`, first rebind the prelude one:

```coil ignore
use prelude::ops::Eq as PreludeEq;

trait Eq<T> {
    fn same(T a, T b) -> bool;
}
```

`==` keeps using the prelude `Eq`.

## Packages

A package is a directory with modules in `src/`. spool fetches packages
listed in `coil.toml`, links them under `.spool/deps`, and passes each one to
the compiler as a package (`--package NAME=DIR`), so `use json::{Json}`
resolves inside the `json` package exactly as a project module would. The
compiler itself never reads `coil.toml` or `coil.lock`; see
[coil.toml](/docs/language/project-config).

Each package resolves `use` on its own:

- The project sees its own modules and the packages it lists under
  `[dependencies]`. A package's own dependencies are not the project's: list
  one to import from it.
- A package sees its own modules, the packages it lists in its own
  `coil.toml`, and the other packages of the build (a library that never
  listed the stdlib still finds it).

### Prefixes

A dependency can be imported under a prefix of your choice, so its modules
cannot collide with yours:

```toml
[dependencies]
stdlib = { git = "https://github.com/ardax-corp/coil-stdlib.git", version = "latest", prefix = "stdlib" }
json = { git = "https://github.com/ardax-corp/coil-json.git", version = "latest" }
```

```coil ignore
use stdlib::io::sync::{println};
use json::{Json};
```

Without a prefix, a dependency's modules are imported as they are named in
it (`use io::sync::{println}`), as before. A prefix is one identifier, and it
is yours alone: a library that imports the stdlib without a prefix (or with
another) keeps doing so, and it is still one stdlib. A type from it is the
same type in your code and in every library that uses it. A module-qualified
path takes the prefix too: `stdlib::io::sync::println("hi")`.

Two dependencies without a prefix that both provide a module under one path
are an error: give one of them a prefix. A dependency's module that would
have the name of one of your own modules is an error too, and the fix is the
same.

A library's macros keep the library's view: when a macro from a dependency
expands to `io::sync::println(…)`, that is the module the library means,
whatever prefix you gave the stdlib. What you pass a macro keeps yours. The
editor (`spool lsp`) and `spool doc` follow your prefixes too: hover, go to
definition, import fixes and doc links use `stdlib::…` where you do.

## Errors

| Code | When |
|------|------|
| `E0900` | No root has a file for the path: ``Module not found: `use a::b::c` ``. Also: a module that two unprefixed dependencies provide, a prefixed dependency used without its prefix, a module of a dependency the project does not list, and a dependency's module with the name of another module |
| `E0100`, `E0101` | The module was found but does not declare the name; reported where the name is used |
| `E0124` | `use path::*` |
| `E0133` | Two imports bind the same local name, or an import takes the name of an item the module declares |
| `E0154` | Modules import each other: ``import cycle: `a -> b -> a` `` |

See [error codes](/docs/language/error-codes) for the full list.
