---
title: "wire caching"
description: "How wire decides that a recipe is up to date: content keys, the reasons --why gives, early cutoff, the .wire directory and the output store that brings back earlier builds."
---

# Caching

wire decides whether a recipe runs by content, not by file times. Every
recipe has a **key**: a SHA-256 over

- its definition in `wire.toml`, after variables are expanded;
- the environment its steps see;
- the programs its commands start (each command's executable, found on
  `PATH`, and the shell when `shell = true`);
- the contents of its `in` files;
- the output hashes of the recipes it needs.

A `coil.*` step adds what a compile may read: spool's flags for the
project, the `coil` executable, `coil.toml`, `coil.lock` and every `.coil`
file under the project's own module roots (see
[built-in steps](/docs/tools/wire/wire-toml#coil-steps)).

## When a recipe runs

A recipe runs when one of these holds, and `wire -n` and `wire --why`
print which one:

| Reason | What it means |
| --- | --- |
| `never built` | wire has no record of it in `.wire/`. |
| `input changed: FILE`, `input added: FILE`, `input removed: FILE` | One of its `in` files (or, for a `coil.*` step, a source file) is different. |
| `need changed: NAME` | A recipe it needs produced different outputs. |
| `tool changed: PROGRAM`, `runs a new tool: PROGRAM` | A program one of its commands starts is a different file, or a command starts one it did not before. |
| `its environment changed` | A variable it sees was set, changed or unset. |
| `the recipe changed` | Its `wire.toml` table, or a variable it uses, is different. |
| `output missing: FILE` | A declared output is gone. |
| `an output was changed or removed since it was built` | Something else wrote over an output. |
| `asked to rebuild (-B)` | You named it with `-B`. |
| `always = true` | It is marked to run every time. |
| `it has no in or out, so it runs every time` | A command recipe with nothing to compare. Give it `in` or `out`. |

```text
$ wire --why hello
hello would run:
  - input changed: src/main.coil
```

### Early cutoff

A recipe's dependents key on what it produced, not on whether it ran. When
a need runs again and writes the same bytes as before (a comment changed in
a schema, a generator rebuilt with no change in behaviour), its hash is the
same, and nothing after it runs.

This also covers a small wrinkle of `coil.*` steps: they key on every
`.coil` file under the module roots, so a generator built with `coil.exe`
sees the code it generates into `src/` as a change, and builds again once.
Its output is the same program, so the recipes after it stay up to date.

## The `.wire` directory

wire keeps its records in `.wire/` next to `wire.toml`:

| Path | Holds |
| --- | --- |
| `.wire/state` | Each recipe's key, the hash of its outputs, and the facts behind the key, which `--why` compares. |
| `.wire/stat` | File hashes by path, size and modification time, so files that did not change are not read again. |
| `.wire/cas/` | The output store. |

Add `.wire/` to `.gitignore`. Deleting it is always safe: the next build
runs everything once. `wire --clean` with no recipe removes it along with
every declared output.

File times have one-second resolution. A file changed in the same second it
was hashed is hashed again on the next run, so a change is never missed;
at worst a file is read twice.

## The output store

After a recipe builds, wire keeps a copy of its outputs in `.wire/cas/`, by
content, under the recipe's key. When a recipe's key matches one it built
before, wire puts those outputs back instead of running it:

```text
$ git switch feature && wire
[3/6] hello
…
$ git switch main && wire
[3/6] hello  restored from the store
wire: 0 ran, 1 restored, 5 up to date
```

Switching branches and back, undoing an edit, or flipping a profile and
back all restore instead of rebuilding.

- Files over 64 MiB are not stored unless the recipe sets `cas = true`;
  `cas = false` keeps a recipe out of the store entirely.
- After each build, the store is cut to `[wire] cas_limit_mb` (2048 MiB by
  default), dropping the entries used least recently. `cas_limit_mb = 0`
  turns the store off.
- A recipe with `always = true`, or named with `-B`, always runs instead of being restored.

The store is local to the project. To share it between CI runs, cache the
`.wire/` directory (see [wire in CI](/docs/tools/wire/ci)).

## What wire cannot see

wire hashes what a recipe declares. It does not trace what a command
actually reads, so a file a command reads but `in` does not list will not
rebuild the recipe when it changes. List every input, or use a directory
(`in = ["schema"]` means every file under it). `wire --strict` catches the
other half of the mistake, a step that [writes outside its
`out`](/docs/tools/wire/running#undeclared-writes).
