---
title: "wire: the build tool"
description: "Build Coil projects from a wire.toml: recipes with inputs and outputs, built-in coil steps, caching by content, parallel runs, an output store, --strict, --watch and cross builds."
---

# wire

[wire](https://github.com/ardax-corp/wire) runs the recipes of a
`wire.toml` as a build graph: each recipe after what it needs, and only
when something it depends on changed. It is written in Coil, and uses
spool for everything a Coil project already declares, so a `coil.exe` step
builds exactly what `spool build` would.

Reach for it when a project is more than one `spool build`: code
generated before compiling, several executables, a C host linking a
Coil-built library, assets to copy or download, tests to run after a
build.

```sh
wire                 # build the default recipe
wire app test        # build these two and what they need
wire --list          # the recipes
wire --graph dist    # what `dist` needs, as a tree
wire -n app -p dev   # what would run, with [profile.dev]
```

`spool wire …` and `coil wire …` run the same thing.

## Install

`spool setup` installs wire into `~/.coil/bin` beside coil, from wire's
release on the same channel, checked against its `SHA256SUMS`;
`spool self-update` keeps it current and `spool doctor` shows it. To add
it to an existing install:

```sh
spool setup --wire-only
```

`--no-wire` leaves it out. A release archive (`wire-<triple>.tar.gz`) or
the bare `wire-<triple>` executable from the
[releases page](https://github.com/ardax-corp/wire/releases) works too.

## A first wire.toml

In a spool project, `wire --init` writes one from `coil.toml`: a recipe for
the package (`coil.exe` for an app, `coil.lib` for a library), one for the
tests when there is a `tests` directory, and an `all` group. For a package
named `hello`:

```toml
# Recipes for hello: `wire` builds the default, `wire --list` shows them all.
[wire]
version = 1
default = "all"

[vars]
opt = "2"

[profile.release]
opt = "3"

[recipe.hello]
description = "The program"
use = "coil.exe"
entry = "src/main.coil"
opt = "${opt}"

[recipe.test]
description = "The tests"
use = "coil.test"

[recipe.all]
needs = ["hello", "test"]
```

`wire` builds `target/hello` and runs the tests; run it again and nothing
happens. Edit a `.coil` file under the project's module roots and both run
again. `wire -p release` builds with `-O 3`.

## wire.toml

```toml
[wire]
version = 1                 # schema version
default = "app"             # what a bare `wire` builds

[vars]                      # ${name} in any string; $$ is a literal $
opt = "3"
out = "target"

[profile.dev]               # wire -p dev: overrides [vars]
opt = "0"

[env]
pass = ["PATH", "HOME"]     # the only host variables steps see
set = { LANG = "C" }

# A command recipe: inputs, outputs, commands (no shell unless shell = true).
[recipe.schemas]
description = "Generate Coil from the JSON schemas"
in  = ["schema/**/*.json", "tools/gen.coil"]
out = ["src/gen/schema.coil"]
run = ["coil tools/gen.coil --allow-read --allow-write -- schema src/gen"]

# A built-in step.
[recipe.app]
use   = "coil.exe"
entry = "src/main.coil"
needs = ["schemas"]
opt   = "${opt}"
out   = ["${out}/app"]

[recipe.dist]               # a group: only needs
needs = ["app"]
```

A recipe takes these keys:

| Key | Meaning |
| --- | --- |
| `description` | One line for `wire --list` |
| `needs` | Recipes that run first |
| `in` | Input files and globs (`*`, `**`, `?`), relative to `wire.toml` |
| `out` | Declared outputs |
| `run` | Commands, in order |
| `shell` | `true`: run each command through the system shell |
| `use` | A built-in step (below) |
| `cwd`, `env` | Working directory and extra variables for this recipe |
| `always` | Run every time; never cached |
| `target` | Cross target triple for `coil.*` steps |
| `cas` | `true` keeps even large outputs in the output store, `false` none |

Without `shell = true`, a command is split into words (quotes group them)
and started directly. Steps see only the variables `[env] pass` names,
plus `[env] set` and the recipe's `env`. An unknown key is an error that
names its line.

## Built-in steps

| `use` | Runs | Writes (when `out` is not given) |
| --- | --- | --- |
| `coil.exe` | `coil package … -o OUT ENTRY` | `target/NAME` (`.exe` on Windows) |
| `coil.obj` | `coil package --emit obj …` | `target/NAME.o` |
| `coil.lib` | `coil package --emit lib …` (a static library for a C host) | `target/libNAME.a` |
| `coil.ccoil` | `coil compile …` | `target/NAME.ccoil` |
| `coil.test` | `coil test … PATHS` (default `tests`) | nothing |
| `copy` | copies `from` (a file, or every file under a directory) to `to` | `to` |
| `fetch` | downloads `url` and checks `sha256` | its one `out` |

The `coil.*` steps take `entry`, `opt` (adds `-O`), `flags` (more coil
flags) and `roots` (more module roots); `coil.test` takes `paths`. They
compile with the flags spool gives coil for the project
(`spool flags --json`: module roots, grants, packaging flags), asking the
spool in `$SPOOL` (`spool wire` sets it) or on `PATH`. Since coil writes no
dependency file, their key covers spool's flags, the coil executable,
`coil.toml`, `coil.lock` and every `.coil` file under the project's own
module roots.

## What gets rebuilt

Each recipe has a key: a SHA-256 over its definition, its environment,
the programs its commands start, the contents of its `in` files and the
output hashes of the recipes it needs. A recipe runs when:

- its key changed;
- one of its outputs is missing or was changed;
- `-B` names it, or it has `always = true`;
- it has commands but neither `in` nor `out`: there is nothing to compare.

Dependents key on what a need produced, not on whether it ran, so a need
that rebuilds to the same bytes stops there.

`wire --why RECIPE` says which of these applies, down to the file that
changed; `wire -n` lists what would run, in order, with the reason.

wire keeps its records in `.wire/` next to `wire.toml`: each recipe's key
and outputs, and file hashes by size and modification time, so unchanged
files are not read again. Add `.wire/` to `.gitignore`.

### The output store

After a recipe builds, wire keeps a copy of its outputs in `.wire/cas/`,
by content. When a recipe's key matches one it built before (you switched
branches and back, or undid an edit), wire puts those outputs back instead
of running it. Files over 64 MiB are kept only with `cas = true`. After
each build the store is cut to `[wire] cas_limit_mb` (2048 by default; 0
turns it off), dropping what was used least recently. `wire --clean`
removes outputs and empties `.wire/`.

## Running

Recipes run as soon as what they need is done, up to `-j` at once (the
number of CPUs by default). A recipe's output is held until it ends and
shown in one piece, only when it fails (or with `-v`), so parallel logs do
not interleave; `-j 1 -v` lets commands write straight to the terminal. On
a terminal, a progress line shows what is running. `-k` builds whatever
does not depend on a failed recipe.

Ctrl+C reaches the running commands directly; SIGTERM to wire ends them
too. wire then stops, keeping what it recorded of the recipes that
finished.

**Undeclared writes.** wire does not sandbox steps. `wire --strict` (for
CI) runs one step at a time, compares the project tree before and after
each, and fails a step that added, changed or removed a file outside its
`out`.

**Watching.** `wire -w RECIPE` builds, then builds again whenever a file
other than a declared output changes. It checks the tree every 500 ms.

**Cross builds.** `wire --target TRIPLE` (or a recipe's `target`) builds
the `coil.*` steps for another OS or CPU into `target/TRIPLE/`; see
[Cross-compiling](/docs/language/cross-compiling) for the kits that
needs.

## Command line

```text
wire [RECIPE...] [flags]

  -p, --profile NAME     apply [profile.NAME] over [vars]
  -s, --set KEY=VALUE    override one variable
  -t, --target TRIPLE    build coil.* steps for this target
  -f, --file PATH        another wire.toml (default: search upward)
  -l, --list             the recipes
  -g, --graph [--dot]    the dependency tree (or Graphviz dot)
  -n, --dry-run          what would run and why, in order
      --why RECIPE       why RECIPE would run, or that it is up to date
  -B, --rebuild          build the named recipes even when up to date
      --clean [RECIPE…]  remove outputs (all, and .wire/, when none named)
  -j, --jobs N           run up to N recipes at once (default: the CPUs)
  -k, --keep-going       after a failure, build what does not depend on it
      --plain            no progress line, even on a terminal
      --strict           one job at a time; fail a step that writes outside its out
  -w, --watch            build, then build again whenever a file changes
      --init             write a wire.toml for the spool project here
      --completions SH   tab completion for bash, zsh or fish
      --names            the recipe names, one per line
  -q, --quiet / -v, --verbose
```

Exit status: 0 done, 1 a step failed, 2 a bad command line or
`wire.toml`. `spool setup --completions` loads wire's tab completion with
coil's and spool's; by hand, `eval "$(wire --completions bash)"` (or
`zsh`), or `wire --completions fish | source`.

## Limitations

- **No Coil-to-Coil static libraries.** A Coil program cannot link a
  library built from Coil, so the `coil.lib` and `coil.obj` steps are for
  C hosts, and Coil code shared between programs stays a spool dependency.
  A dynamic library that a program loads at run time builds with a `run`
  recipe.
- **No sandbox.** wire trusts `in` and `out`; `--strict` catches
  undeclared writes, not undeclared reads.
- **Polling watch.** `--watch` polls the tree, since Coil has no file-watch
  API yet.
- **Whole-second times.** File times have one-second resolution; a file
  changed in the same second it was hashed is read again next time, so no
  change is missed, only a little work repeated.
