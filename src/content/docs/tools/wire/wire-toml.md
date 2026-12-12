---
title: "wire.toml reference"
description: "Every table and key of a wire.toml: [wire], [vars], profiles, [env], recipe keys, command and built-in steps, and input globs."
---

# wire.toml

wire looks for `wire.toml` in the current directory, then in each directory
above it (`-f PATH` names one). Paths in it are relative to the directory it
is in, and commands run there unless a recipe sets `cwd`.

A whole file, with one of everything:

```toml
[wire]
version = 1                 # schema version
default = "app"             # what a bare `wire` builds
cas_limit_mb = 2048         # output store size; 0 turns the store off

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

An unknown table or key is an error that names its line, and so are a
`needs` entry that names no recipe and recipes that need each other in a
cycle. wire checks the whole file before it runs anything.

## `[wire]`

| Key | Meaning |
| --- | --- |
| `version` | The schema version. `1` today; required to be a whole number from 1. |
| `default` | The recipe a bare `wire` builds. Without one, `wire` needs a recipe named on the command line. |
| `cas_limit_mb` | The size the [output store](/docs/tools/wire/caching#the-output-store) is cut to after each build, in MiB. Default `2048`; `0` turns the store off. |

## Variables: `[vars]` and profiles

`${name}` in any string of a recipe is replaced by a variable. `[vars]`
sets them; a value can use the variables set before it:

```toml
[vars]
root = "target"
out  = "${root}/release"
```

`[profile.NAME]` tables override `[vars]` when you pass `-p NAME`, and
`-s KEY=VALUE` (`--set`) overrides both, so the order is `[vars]`, then the
profile, then `--set`. A `${name}` that no variable sets is an error, never
an empty string. `$$` is a literal `$`.

```sh
wire -p release                 # [vars] with [profile.release] over them
wire -p release -s opt=2        # and opt = "2" over that
```

## `[env]`: what steps see

Steps do not inherit wire's whole environment, so a build does not change
because of something set in one shell and not another.

| Key | Meaning |
| --- | --- |
| `pass` | The host variables steps see. Without `pass`, wire passes a default list: `PATH`, `HOME`, `USER`, `LOGNAME`, `TMPDIR`, `TMP`, `TEMP`, `LANG`, `TERM`, `COIL_HOME`, and on Windows `SystemRoot`, `ComSpec`, `PATHEXT`, `USERPROFILE`, `APPDATA` and `LOCALAPPDATA`. |
| `set` | Variables set for every step, as a table. |

A recipe's own `env` table comes last, so the order is the passed host
variables, then `[env] set`, then the recipe's `env`, later ones winning.
wire also sets `WIRE_RECIPE` to the name of the recipe a step belongs to.
The environment is part of a recipe's [key](/docs/tools/wire/caching), so
changing a passed variable rebuilds what it reaches.

## Recipes

Each `[recipe.NAME]` table is one node of the build graph. A recipe is one
of three kinds:

- a **command recipe** has `run`: commands run in order;
- a **built-in step** has `use`: one of the steps below;
- a **group** has only `needs`: building it builds what it names.

| Key | Meaning |
| --- | --- |
| `description` | One line for `wire --list`. |
| `needs` | Recipes that must be built first. |
| `in` | Input files and globs, relative to `wire.toml`. Their contents go into the recipe's key. |
| `out` | Declared outputs. wire checks them after the recipe runs, records their hashes, and removes them before a run so a failed step never leaves an old file that looks like a result. |
| `run` | Commands, in order. A command that fails stops the recipe. |
| `shell` | `true`: run each command through the system shell (`sh -c`, or `cmd /c` on Windows). |
| `use` | A built-in step (below). |
| `cwd` | The directory commands run in, relative to `wire.toml`. |
| `env` | Extra variables for this recipe's steps, as a table. |
| `always` | `true`: run every time; never cached. For a recipe that deploys, or reads something wire cannot see. |
| `target` | The target triple for a `coil.*` step; `wire --target` sets it for the recipes that have none. |
| `cas` | `true`: keep the outputs in the output store even when one is over 64 MiB. `false`: never keep them. |

A string key that takes a list (`needs`, `in`, `out`, `run`) also takes a
single string: `in = "VERSION"` is `in = ["VERSION"]`.

### Commands

Without `shell = true`, a command is split into words and started
directly: no pipes, redirects, `&&` or `$VAR` expansion, and the same on
every platform. Single quotes group words exactly as written; double quotes
group words and take `\"` and `\\` inside; elsewhere a backslash escapes the
next character.

```toml
[recipe.bundle]
in  = ["assets/**/*.png"]
out = ["target/sprites.bin"]
run = ["target/pack --out 'target/sprites.bin' assets"]
```

With `shell = true`, each command goes to the shell as written. The shell
and every program a command starts are part of the recipe's key, so
upgrading a tool rebuilds what used it.

### Input globs

`in` takes paths and patterns:

| Pattern | Matches |
| --- | --- |
| `*` | any characters in one path segment (not `/`) |
| `?` | one character |
| `**` | any number of directories, as a whole segment: `schema/**/*.json` |
| a path with no wildcard | that file, or every file under it when it is a directory |

`.git`, `.wire` and `.spool` directories are never searched. A pattern that
matches nothing is not an error; the recipe just has fewer inputs.

## Built-in steps

| `use` | Runs | Writes (when `out` is not given) |
| --- | --- | --- |
| `coil.exe` | `coil package … -o OUT ENTRY` | `target/NAME` (`.exe` for Windows) |
| `coil.obj` | `coil package --emit obj …` | `target/NAME.o` |
| `coil.lib` | `coil package --emit lib …`: a static library for a C host | `target/libNAME.a` |
| `coil.ccoil` | `coil compile …`: a `.ccoil` archive | `target/NAME.ccoil` |
| `coil.test` | `coil test … PATHS` | nothing |
| `copy` | copies `from` to `to` | `to` |
| `fetch` | downloads `url` with `curl` and checks `sha256` | its one `out` |

`NAME` is the recipe's name. With a `target`, the default output goes to
`target/TRIPLE/` instead.

### `coil.*` steps

| Key | Meaning |
| --- | --- |
| `entry` | The file to compile. Required, except for `coil.test`. |
| `opt` | The optimization level, passed as `-O`. |
| `flags` | More coil flags, such as `["--allow-read"]` for a program that reads files. |
| `roots` | More module roots, besides the project's. |
| `paths` | `coil.test` only: the files or directories to test (default `tests`). |

They compile with the flags spool gives coil for the project
(`spool flags --json`: module roots, dependencies, grants and packaging
flags from `coil.toml`), so they build exactly what `spool build` and
`spool test` would. wire asks the spool in `$SPOOL` (`spool wire` sets it),
else `spool` on `PATH`, and runs the `coil` that spool names.

Since coil writes no dependency file, wire cannot tell which files a
compile read. A `coil.*` step's key covers spool's flags, the `coil`
executable, `coil.toml`, `coil.lock` and every `.coil` file under the
project's own module roots, plus `entry` and, for `coil.test`, `paths`.

### `copy`

`from` is a file or a directory; a directory is copied with every file
under it. `to` is where it goes, and is the recipe's output.

```toml
[recipe.assets]
use  = "copy"
from = "assets"
to   = "target/dist/assets"
```

### `fetch`

Downloads one file with `curl` (`curl.exe` on Windows) and fails unless its
SHA-256 matches. It needs exactly one `out`.

```toml
[recipe.font]
use    = "fetch"
url    = "https://example.com/fonts/inter-4.0.zip"
sha256 = "<the file's sha256>"
out    = ["vendor/inter.zip"]
```

Since the hash is in the key, the download happens once; a new `sha256` (or
a missing file) fetches again.
