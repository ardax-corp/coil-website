---
title: "wire command line"
description: "Every wire flag: choosing recipes, profiles and variables, inspecting the graph, explaining rebuilds, cleaning, parallel jobs, exit status and tab completion."
---

# wire command line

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
      --version
```

`spool wire …` and `coil wire …` take the same arguments. `coil wire` looks
for `wire` beside `coil`, then in `$COIL_HOME/bin` (`~/.coil/bin`), then on
`PATH`.

## Choosing what to build

`wire` alone builds the `[wire] default` recipe. Name recipes to build them
instead, with everything they need:

```sh
wire                     # the default
wire app test            # app, test and their needs
wire -p release dist     # with [profile.release] over [vars]
wire -s opt=0 app        # with opt = "0", whatever [vars] and the profile say
wire -t x86_64-pc-windows-gnu app   # coil.* steps for Windows, into target/x86_64-pc-windows-gnu/
```

A name that is not a recipe is an error, and so is a `-p` profile with no
`[profile.NAME]` table (the message lists the profiles there are). `-s` can
be given more than once.

## Looking at the graph

```text
$ wire --list
  gen     coil.exe    The code generator
  info    run         Generate src/build_info.coil from VERSION
  hello   coil.exe    The program
  assets  copy
  test    coil.test
* dist    group

* default: `wire` alone builds dist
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

`--graph` with no recipe named shows every recipe nothing else needs.
`--graph --dot` prints the same graph for Graphviz:

```sh
wire --graph --dot | dot -Tsvg > graph.svg
```

`--names` prints the recipe names one per line, for scripts and shell
completion.

## Asking why

`-n` (`--dry-run`) runs nothing. It lists the recipes in the order they
would build, with what would run for each and why:

```text
$ wire -n
[1/6] gen  up to date
[2/6] info  would run: input changed: VERSION
  $ target/gen
  -> src/build_info.coil
[3/6] hello  would run: needs `info`, which would run
  use coil.exe
    entry = src/main.coil
    opt = 2
  -> target/hello
…
```

`--why RECIPE` answers for one recipe:

```text
$ wire --why hello
hello would run:
  - input changed: src/main.coil
```

The reasons are listed under [Caching](/docs/tools/wire/caching#when-a-recipe-runs).

## Forcing and cleaning

`-B` (`--rebuild`) builds the recipes named on the command line even when
they are up to date; their needs still build only if they changed.

`--clean RECIPE…` removes the declared outputs of the named recipes and
forgets them, so the next build runs them. `--clean` with no recipe removes
every recipe's outputs and the whole `.wire/` directory, output store
included.

## Running

`-j N` runs up to `N` recipes at once; the default is the number of CPUs.
`-k` (`--keep-going`) keeps building whatever does not depend on a recipe
that failed. `--strict`, `--watch` and how output is shown are covered in
[Running and watching](/docs/tools/wire/running).

`-q` prints only failures. `-v` prints every step's command and its output,
even when it succeeds, and why each recipe ran. `--plain` turns off the
progress line.

## Exit status

| Status | Meaning |
| --- | --- |
| `0` | Everything asked for is built (or was up to date). |
| `1` | A step failed. With `--strict`, a step wrote outside its `out`. |
| `2` | A bad command line or `wire.toml`: an unknown flag or recipe, a syntax error, an unknown key, a missing need or a cycle. Nothing ran. |

## Starting a project

`wire --init` writes a `wire.toml` for the spool project in the current
directory, from its `coil.toml`: a recipe for the package (`coil.exe` for a
program, `coil.lib` for a library, `coil.ccoil` for a module), `test` when
there is a `tests` directory, and `all` for both. It will not overwrite an
existing `wire.toml`. See [A first wire.toml](/docs/tools/wire#a-first-wiretoml).

## Tab completion

`spool setup --completions` loads wire's tab completion along with coil's
and spool's, for your shell. By hand:

```sh
eval "$(wire --completions bash)"      # in ~/.bashrc
eval "$(wire --completions zsh)"       # in ~/.zshrc
wire --completions fish | source       # in ~/.config/fish/config.fish
```

Completion offers the flags and the recipe names of the `wire.toml` it
finds from the current directory.
