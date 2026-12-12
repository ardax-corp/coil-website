---
title: "Coil now has a build system - wire"
description: "wire builds Coil projects from a wire.toml: recipes with inputs and outputs, built-in coil steps, caching by content, an output store, parallel runs, --strict, --watch and cross builds. It is written in Coil and installs with spool."
date: 2026-12-12
---

# Coil now has a build system - wire

spool knows how to build one Coil program: `spool build`, `spool test`,
done. Real projects tend to grow a second step sooner or later. Code gets
generated from a schema before the compiler runs. A tool is built and then
run as part of the build. A C host links a Coil-built library. Assets get
copied next to the executable, a font gets downloaded, the release goes out
for three operating systems. Until now that meant a shell script or a
Makefile beside `coil.toml`, rebuilding everything every time or trusting
file times.

[wire](https://github.com/ardax-corp/wire) is the build tool for those
projects. You describe the steps as recipes in a `wire.toml`, and wire runs
them as a graph: each one after what it needs, only when something it
depends on changed, and as many at once as your machine has cores.

## A taste

```toml
[wire]
version = 1
default = "dist"

[vars]
opt = "2"

[profile.release]
opt = "3"

# A Coil tool, built first...
[recipe.gen]
use   = "coil.exe"
entry = "tools/info.coil"
flags = ["--allow-read", "--allow-write"]
out   = ["target/gen"]

# ...then run to generate code the program imports.
[recipe.info]
needs = ["gen"]
in    = ["VERSION"]
out   = ["src/build_info.coil"]
run   = ["target/gen"]

[recipe.app]
use   = "coil.exe"
entry = "src/main.coil"
needs = ["info"]
opt   = "${opt}"

[recipe.assets]
use  = "copy"
from = "assets"
to   = "target/dist/assets"

[recipe.test]
use   = "coil.test"
needs = ["info"]

[recipe.dist]
needs = ["app", "assets", "test"]
```

```text
$ wire
[1/6] gen
[4/6] assets
[2/6] info
[3/6] app
[5/6] test
[6/6] dist
wire: 6 ran, 0 up to date
```

Edit `VERSION` and ask what would happen:

```text
$ echo 0.4.0 > VERSION
$ wire --why app
app would run:
  - needs `info`, which would run
$ wire
[2/6] info
[3/6] app
[5/6] test
[6/6] dist
wire: 4 ran, 2 up to date
```

The generator and the assets did not change, so they did not run. Put
`VERSION` back and run `wire` again, and `info` and `app` are not rebuilt
at all: wire has built those exact inputs before, and restores the outputs
from its store.

You do not have to write the first file by hand: in a spool project,
`wire --init` writes one from `coil.toml`, with recipes for the program (or
library), its tests and an `all` group.

## What it does

- **Built-in Coil steps.** `coil.exe`, `coil.lib`, `coil.obj`, `coil.ccoil`
  and `coil.test` compile with exactly the flags spool would use for the
  project (module roots, dependencies, grants), so a recipe builds what
  `spool build` builds. `copy` copies files and directories, and `fetch`
  downloads a file and checks its SHA-256.
- **Command recipes.** Anything else is a command with declared `in` and
  `out`. Commands start directly, with no shell, so a `wire.toml` behaves
  the same on Linux, macOS and Windows; `shell = true` opts into one.
- **Caching by content.** A recipe's key is a SHA-256 over its definition,
  its environment, the programs it starts, its inputs and what its needs
  produced. File times only decide which files to hash again. When a need
  rebuilds to the same bytes, nothing after it runs.
- **An output store.** wire keeps a copy of what each recipe built, by key.
  Switch branches and back, or undo an edit, and the outputs come back from
  the store instead of being rebuilt. Keep `.wire/` in your CI cache and a
  fresh runner restores them too.
- **Parallel, readable runs.** Recipes run as soon as their needs are done.
  Each one's output is held and shown in one piece, only when it fails, so
  parallel logs never interleave. `-k` keeps building what a failure does
  not touch.
- **`--strict` for CI.** wire does not sandbox steps, so it checks instead:
  `--strict` runs one step at a time and fails any step that writes a file
  outside its declared `out`.
- **`--watch`.** Build, then build again whenever a file changes.
- **Cross builds.** `wire --target x86_64-pc-windows-gnu`, or a `target` on
  a recipe, builds the Coil steps for another OS or CPU with the
  [cross-compiling](/docs/language/cross-compiling) support coil gained
  this month. One `wire release` can build Linux, Windows and macOS
  executables in parallel on one machine.
- **Profiles and variables.** `${name}` anywhere, `[profile.release]` with
  `-p release`, and `-s key=value` for a one-off.
- **Explaining itself.** `wire --list`, `wire --graph` (or `--graph --dot`
  for Graphviz), `wire -n` for what would run and why, and `wire --why`.

## Written in Coil

wire is a Coil program, built with spool, like spool itself. It hashes with
a SHA-256 written in Coil, runs steps as child processes under a task scope
that streams their output, and stops cleanly on Ctrl+C: the commands
running get the signal directly, and wire keeps the records of what
finished. Building a real tool on the language is also how we find what
Coil is still missing: `--watch` polls, for one, because Coil has no
file-watch API yet.

## Getting it

`spool setup` installs wire into `~/.coil/bin` beside coil, checked
against its release's `SHA256SUMS`, and `spool self-update` keeps it
current. On an existing install:

```sh
spool setup --wire-only
wire --version
```

`coil wire …` and `spool wire …` run it too. Releases follow the same
pattern as coil and spool: a rolling `edge` build after every green run on
`main`, for x86_64 and aarch64 Linux, static x86_64 Linux, Apple silicon
and Intel Macs, and Windows.

## Limits

wire is new, and a few things are out of scope for its first version. A
Coil program cannot link a static library built from Coil, so `coil.lib` is
for C hosts and Coil code shared between programs stays a spool dependency.
wire trusts what recipes declare: `--strict` catches undeclared writes, not
undeclared reads. And `--watch` polls the tree every half second.

The [wire docs](/docs/tools/wire) cover everything: the
[wire.toml reference](/docs/tools/wire/wire-toml), the
[command line](/docs/tools/wire/commands), [caching](/docs/tools/wire/caching),
[running and watching](/docs/tools/wire/running) and
[wire in CI](/docs/tools/wire/ci).
