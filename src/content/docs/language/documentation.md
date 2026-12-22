---
title: "Documentation: `///`, `//!` and `coil doc`"
description: "Write docs next to the code with /// and //!, then turn them into HTML, Markdown or man pages with coil doc, or read them in the terminal with coil doc show."
---

# Documentation: `///`, `//!` and `coil doc`

Docs live next to the code. `///` lines document the declaration below them; `//!` lines at the top of a file document the module. `coil doc` turns them into a site (HTML), Markdown pages, man pages or JSON, and `coil doc show` prints one item's docs in the terminal. The examples in docs also run as tests ([Doc-tests](/docs/language/test-harness#doc-tests)).

```coil
//! Shapes and their areas.
//!
//! Every shape implements `Area`.

/// A circle around the origin.
class Circle {
    /// Distance from the center to the edge.
    pub radius: float,
}

/// The area of `c`.
///
/// # Examples
///
/// ```
/// # use geo::shapes::{area, Circle};
/// let a = area(new Circle(1.0));
/// assert!(a > 3.14);
/// ```
fn area(Circle c) -> float {
    return 3.14159 * c.radius * c.radius;
}
```

## Writing docs

- The first paragraph is the summary: module tables, search results and editor hovers show it, so make it one sentence that stands alone.
- `# Heading` lines start sections. `Examples`, `Returns`, `Errors`, `Panics` and `Safety` have fixed places on a page; any other heading is shown as written. A `# See also` section replaces the list `coil doc` builds from what the docs link to.
- Inline code that names an item becomes a link: `` `Circle` ``, `` `area` ``, `` `Vec::push` ``, `` `io::fs::read_file` ``. Names resolve in the current type, the current module, the prelude and the libraries the project depends on. Parameter names stay plain code.
- A parameter's own `///` lines (written right before it) fill the Description column of the Parameters table.
- Code fences without a tag, or tagged `coil`, `no_run`, `should_panic`, `compile_fail` or `ignore`, are Coil examples. Lines starting `# ` are hidden from the hover but shown on the page, so every example can be copied and run.

Top-level declarations have no `pub`: every one can be imported. `coil doc` documents the ones with `///` docs, the types that documented signatures name, and their public members. Mark a documented-looking helper `#[doc(hidden)]` to leave it out, or pass `--all` to document everything.

## `coil doc`

```sh
coil doc                          # HTML for ./src into target/doc
coil doc src --open               # ... and open it in a browser
coil doc --format markdown -o docs/api
coil doc --format man -o man      # man3/<module>.3coil: man -l man/man3/geo::shapes.3coil
coil doc --format json -o -       # the documentation model, for your own tools
coil doc --check                  # files that do not parse, `a::b` references that name nothing
coil doc --builtins               # also the compiler's modules, primitive types and keywords
```

Each module gets a page listing its submodules and items; each type, function, constant and macro a page; each method a page under its type. The HTML has a search box (press `/`), light and dark colors and links to the source when you pass `--source-url 'https://host/repo/blob/{commit}/{path}#L{line}'`.

`coil doc` reads sources with the parser only, so a project that does not compile yet still gets its docs.

## In the terminal

```sh
coil doc show Vec::push           # one item, formatted, through $PAGER
coil doc show io::fs              # a module
coil doc show --root src area     # your own code (spool passes its roots for you)
coil doc search read file         # names and summaries with every word
```

Colors follow the terminal; `NO_COLOR` or `--color never` turns them off. `--markdown` prints the page's Markdown instead.

## Themes

Pages come from [minijinja](https://docs.rs/minijinja) templates (Jinja syntax), so nothing about the look is fixed. The built-in themes are `default` (HTML), `markdown` and `man`; `coil doc theme` lists them.

- Change colors and fonts without touching templates: every color in the `default` theme is a CSS custom property. Set them with `--var accent=#7c3aed` or in `coil-doc.toml`, or add a stylesheet with `--css extra.css`.
- Replace a single template: `--templates doc/templates` with, say, a `module.j2` of your own; the rest come from the theme.
- Start a theme of your own from a built-in one: `coil doc theme default my-theme` copies it, then `coil doc --theme my-theme`. A theme's `theme.toml` can say `extends = "markdown"` to inherit the rest.

A theme is a directory with `theme.toml`, `module.j2`, `item.j2`, optionally `member.j2` (method pages) and `index.j2`, and a `static/` directory copied to the output. Templates see the page's `module`, `item` and `member`, the whole set as `docset`, and `vars`; the `docs` filter renders doc Markdown in the theme's format with links resolved, and `url(id)` links to any item. `coil doc --format json` shows every field a template can read.

This site's own API reference is `coil doc` with a Markdown theme that writes the pages the site builds.

## `coil-doc.toml`

`coil doc` reads `coil-doc.toml` in the current directory (or the file `--config` names). Flags override it.

```toml
[output]
dir = "target/doc"
theme = "default"
title = "geo"
css = ["doc/extra.css"]

[theme.vars]
accent = "#7c3aed"

[[library]]
key = "geo"
root = "src"
source_url = "https://github.com/me/geo/blob/{commit}/{path}#L{line}"
```

Several `[[library]]` tables document several libraries in one run, with links between them (`deps = ["other"]`); each goes in its own subdirectory (`out`) and can link with absolute URLs (`base_url`) when a theme asks for them. `builtins = true` adds the compiler's modules.

A library that imports a dependency under a [prefix](/docs/language/modules#prefixes) says so in a `prefixes` table (`prefixes = { stdlib = "stdlib" }`, prefix = library key): its docs then link `stdlib::io::sync` into that library, and reach it through the prefix only. On the command line, `--dep NAME:PREFIX` does the same for the project's library and `--dep FROM/NAME:PREFIX` for the `--root` library `FROM`; `coil doc show --dep stdlib:stdlib stdlib::io::sync::println` finds the item under its prefixed name.

## With spool

`spool doc` runs `coil doc` for the project and documents the builtin modules, the standard library and every package beside it, so the project's docs link into them (`--no-builtins` and `--no-deps` leave them out). Each library's docs name its dependencies the way it imports them, prefixes included; the dependencies' own pages keep their unprefixed names. `spool doc show <name>` and `spool doc search <words>` read all of them in the terminal.

A `[doc]` table in `coil.toml` sets the defaults; options on the command line win:

```toml
[doc]
dir = "target/doc"
format = "html"           # html, markdown, man, json
theme = "doc/theme"       # a built-in theme name or a theme directory
css = ["doc/extra.css"]
title = "Geo"
builtins = true           # document and link the builtin modules
deps = true               # document and link the stdlib and packages

[doc.vars]
accent = "#7c3aed"
```

It also takes `templates`, `clean` and `all`, as `[output]` does. A `coil-doc.toml` in the project root describes the libraries itself; `spool doc` then only forwards its flags.
