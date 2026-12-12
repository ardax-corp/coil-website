---
title: "Running and watching"
description: "How wire runs recipes: in parallel, with output held per recipe, a progress line, Ctrl+C handling, --keep-going, --strict for undeclared writes, --watch, and cross builds with --target."
---

# Running and watching

## Parallel runs

wire starts a recipe as soon as everything it needs is done, up to `-j`
recipes at once (the number of CPUs by default). The `[n/total]` numbers
are the order wire planned; with several jobs, lines can come out of that
order as recipes finish.

```text
$ wire
[1/6] gen
[3/6] hello
[4/6] assets
[5/6] test
[6/6] dist
wire: 4 ran, 2 up to date
```

A recipe's output is held until it ends, and shown in one piece only when
it fails (or always with `-v`), so the logs of parallel steps never
interleave:

```text
[1/6] gen
--- gen
Error: [E0101] Cannot find function `read_txt`
   ╭─[ /tmp/hello/tools/info.coil:5:19 ]
…
error: recipe `gen` failed: `coil package` exited with 1
error: 5 of 6 recipes failed or were skipped
```

When a step fails, wire lets the steps already running finish, starts no
new ones, and exits with status 1. With `-k` (`--keep-going`) it goes on
building every recipe that does not depend on the failed one, and says
which recipes it skipped:

```text
$ wire -k
error: recipe `info` failed: input VERSION does not exist
[3/6] hello  skipped (needs info, which failed)
[5/6] test  skipped (needs info, which failed)
[6/6] dist  skipped (needs hello, which failed)
error: 4 of 6 recipes failed or were skipped
```

On a terminal, a progress line at the bottom shows what is running. It is
off with `--plain`, `-q` or `-v`, when stderr is not a terminal, and when
the `CI` variable is set. `-j 1 -v` lets each command write straight to the
terminal as it runs, which suits a step with its own progress output.

## Stopping

Ctrl+C reaches the running commands directly, since they share wire's
process group, and they stop the way they normally do on Ctrl+C. A SIGTERM
sent to wire alone ends them too. wire then stops and keeps the records of
the recipes that finished, so the next run picks up where this one left
off. A recipe that was stopped half way has its outputs removed at its next
run, never mistaken for a result.

## Undeclared writes

wire does not sandbox steps: a command can write anywhere. An output that
is not in `out` is not checked, stored or cleaned, and a recipe that reads
it may build from a stale file.

`--strict` finds those writes. It runs one step at a time, compares the
project tree before and after each, and fails a step that added, changed or
removed a file outside its `out`:

```text
$ wire --strict
[1/1] sloppy
error: recipe `sloppy` failed: --strict: it wrote outside its `out`: added stray.txt
error: 1 of 1 recipes failed or were skipped
```

It is slower, since nothing runs in parallel, so it is meant for CI. The
tree comparison leaves out `.git`, `.wire`, `.spool` and `.comptime`.

## Watching

```sh
wire -w           # the default recipe
wire -w app test
```

`--watch` builds, then checks the project every 500 ms and builds again
when a file other than a declared output is added, changed or removed. It
reads `wire.toml` again before each build, so edits to it take effect too.
Ctrl+C ends it.

```text
$ wire -w hello
wire: nothing to do, 3 up to date
wire: watching for changes (Ctrl+C stops)
wire: changed VERSION; building again
[2/3] info
[3/3] hello
wire: 2 ran, 1 up to date
wire: watching for changes (Ctrl+C stops)
```

Only files under the `wire.toml` directory count, and the same directories
`--strict` skips are left out. A step that writes files it does not declare
will start the next build by itself; declare them in `out`, or write them
outside the project.

Watching polls because Coil has no file-watch API yet. On a very large
tree, each check reads every file's size and time, so keep generated trees
such as `node_modules` out of the project directory, or run wire from a
subdirectory with its own `wire.toml`.

## Cross builds

`wire --target TRIPLE` builds every `coil.*` step that has no `target` of
its own for another OS or CPU, into `target/TRIPLE/`. A recipe's `target`
key pins it to one triple, so a single `wire.toml` can build several:

```toml
[recipe.linux]
use    = "coil.exe"
entry  = "src/main.coil"
target = "x86_64-unknown-linux-musl"

[recipe.windows]
use    = "coil.exe"
entry  = "src/main.coil"
target = "x86_64-pc-windows-gnu"

[recipe.mac]
use    = "coil.exe"
entry  = "src/main.coil"
target = "aarch64-apple-darwin"

[recipe.release]
needs = ["linux", "windows", "mac"]
```

`wire release` then writes `target/x86_64-unknown-linux-musl/linux`,
`target/x86_64-pc-windows-gnu/windows.exe` and
`target/aarch64-apple-darwin/mac`, in parallel. Each target needs its link
kit, which `spool target add TRIPLE` installs; see
[Cross-compiling](/docs/language/cross-compiling).
