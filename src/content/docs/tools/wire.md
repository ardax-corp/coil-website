---
title: "wire: the build tool"
description: "Build Coil projects from a wire.toml: what wire is for, installing it, and a first project with generated code, a program, assets and tests."
---

# wire

[wire](https://github.com/ardax-corp/wire) is the build tool for Coil
projects. It reads a `wire.toml`, runs its recipes as a build graph (each
one after the recipes it needs, and only when something it depends on
changed) and runs whatever can run at the same time in parallel. It is
written in Coil, and it takes everything a Coil project already declares
from spool, so a `coil.exe` step builds exactly what `spool build` would.

A project that is one program and its tests does not need it:
`spool build` and `spool test` cover that. Reach for wire when there is
more than one step:

- code generated before the compiler runs (from a schema, a table, a
  version file);
- several executables, or a tool built and then run during the build;
- a C or C++ host that links a Coil-built static library;
- assets to copy or download, and tests to run after a build;
- the same build for several targets.

```sh
wire                 # build the default recipe
wire app test        # build these two and what they need
wire --list          # the recipes
wire --graph dist    # what `dist` needs, as a tree
wire -n app -p dev   # what would run, with [profile.dev], and why
```

`spool wire …` and `coil wire …` run the same thing.

The rest of the wire docs:

- [wire.toml](/docs/tools/wire/wire-toml): every table and key, variables,
  profiles, the environment steps see and the built-in steps.
- [Command line](/docs/tools/wire/commands): every flag, exit status and
  tab completion.
- [Caching](/docs/tools/wire/caching): when a recipe runs, `--why`, the
  `.wire/` directory and the output store.
- [Running and watching](/docs/tools/wire/running): parallel runs, output,
  Ctrl+C, `--strict`, `--watch` and cross builds.
- [wire in CI](/docs/tools/wire/ci): installing it on a runner, `--strict`,
  caching `.wire/` between runs.

## Install

`spool setup` installs wire into `~/.coil/bin` beside coil, from wire's
release on the same channel, checked against the release's `SHA256SUMS`.
`spool self-update` keeps it current, and `spool doctor` shows it. To add
it to an install made before wire existed:

```sh
spool setup --wire-only
```

`--no-wire` leaves it out of a setup. You can also take the release archive
(`wire-<triple>.tar.gz`) or the bare `wire-<triple>` executable from the
[releases page](https://github.com/ardax-corp/wire/releases) and put it on
your `PATH`. Builds exist for x86_64 and aarch64 Linux (glibc), x86_64
Linux (musl), Apple silicon and Intel Macs, and x86_64 Windows.

```sh
wire --version
```

## A first wire.toml

In a spool project, `wire --init` writes one from `coil.toml`. For a
program named `hello` with a `tests` directory:

```sh
spool init --name hello
wire --init
```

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

A library package (`kind = "lib"`) gets a `coil.lib` recipe instead, and a
module package a `coil.ccoil` one. `--init` refuses to overwrite a
`wire.toml`, and needs a `coil.toml` in the current directory.

```text
$ wire
[1/3] hello
[2/3] test
[3/3] all
wire: 3 ran, 0 up to date
$ wire
wire: nothing to do, 3 up to date
```

`wire` built `target/hello` and ran the tests. The second run found nothing
changed. Edit a `.coil` file under the project's module roots and both run
again; `wire -p release` builds with `-O 3`. Add `.wire/`, where wire keeps
its records, to `.gitignore`.

## Growing it

Say the program should print its version, kept in a `VERSION` file, and
ship with an `assets` directory. A small Coil tool turns `VERSION` into a
module the program imports:

```coil no_run
// tools/info.coil
use io::file::{read_text, write_text};
use text::{Text};

fn main() -> Result<(), IoError> {
    let version = read_text("VERSION")?;
    write_text("src/build_info.coil", "const VERSION = \"" + version.trim() + "\";\n")?;
}
```

```coil no_run
// src/main.coil
use io::sync::{println};
use build_info::VERSION;

fn main() {
    println("hello " + VERSION)?;
}
```

The `wire.toml` builds the tool, runs it, builds the program, copies the
assets and runs the tests:

```toml
[wire]
version = 1
default = "dist"

[vars]
opt = "2"
out = "target"

[profile.release]
opt = "3"

[recipe.gen]
description = "The code generator"
use   = "coil.exe"
entry = "tools/info.coil"
flags = ["--allow-read", "--allow-write"]
out   = ["${out}/gen"]

[recipe.info]
description = "Generate src/build_info.coil from VERSION"
needs = ["gen"]
in    = ["VERSION"]
out   = ["src/build_info.coil"]
run   = ["${out}/gen"]

[recipe.hello]
description = "The program"
use   = "coil.exe"
entry = "src/main.coil"
needs = ["info"]
opt   = "${opt}"
out   = ["${out}/hello"]

[recipe.assets]
use  = "copy"
from = "assets"
to   = "${out}/dist/assets"

[recipe.test]
use   = "coil.test"
needs = ["info"]

[recipe.dist]
needs = ["hello", "assets", "test"]
```

```text
$ wire --graph
dist  [group]
├─ hello  [coil.exe]
│  └─ info
│     └─ gen  [coil.exe]
├─ assets  [copy]
└─ test  [coil.test]
   └─ info  (see above)
```

Change `VERSION` and `wire -n` says what that touches:

```text
$ echo 0.3.2 > VERSION
$ wire -n
[1/6] gen  up to date
[2/6] info  would run: input changed: VERSION
[3/6] hello  would run: needs `info`, which would run
[4/6] assets  up to date
[5/6] test  would run: needs `info`, which would run
[6/6] dist  would run: needs `hello`, which would run; needs `test`, which would run
```

Put `VERSION` back to what it was and run `wire` again: `info` and `hello`
come back from the [output store](/docs/tools/wire/caching#the-output-store)
instead of running, because wire has built those exact inputs before.

## Limitations

- **No Coil-to-Coil static libraries.** A Coil program cannot link a
  library built from Coil, so the `coil.lib` and `coil.obj` steps are for
  C hosts, and Coil code shared between programs stays a spool dependency.
  A dynamic library that a program loads at run time builds with a `run`
  recipe.
- **No sandbox.** wire trusts `in` and `out`; `--strict` catches
  undeclared writes, not undeclared reads.
- **Polling watch.** `--watch` checks the tree every 500 ms, since Coil has
  no file-watch API yet.
- **Whole-second times.** File times have one-second resolution; a file
  changed in the same second it was hashed is read again next time, so no
  change is missed, only a little work repeated.
