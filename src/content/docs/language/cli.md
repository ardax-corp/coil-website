---
title: Command line
description: Every coil subcommand and the flags that matter day to day, plus the sibling binaries the toolkit ships.
---

# Command line

`coil` compiles and runs Coil programs. Most projects drive it through
[spool](/packages/spool), which adds the module roots and permission flags
from `coil.toml`; this page is for running `coil` directly. `coil --help`
and `coil <command> --help` print the complete, current list of options.

Flags go before the file: `coil --root ../coil-stdlib/src -A app.coil`. With a
subcommand they go after it: `coil compile --root ../coil-stdlib/src app.coil`.

## Commands

| Invocation | What it does |
|------------|--------------|
| `coil <file.coil>` | Compile and run as [native code](/docs/language/native-code). The compiled program is kept in the [build cache](#build-cache), so running it again skips compiling the source. |
| `coil compile <file.coil> [-o path]` | Compile to a `.ccoil` archive of the program's MIR and data (`out.ccoil` unless `-o`). |
| `coil run <file.ccoil>` | Run a compiled archive as [native code](/docs/language/native-code). An archive from an incompatible runtime is rejected. |
| `coil package <file.coil> [-o path]` | Build a single native executable for this OS and CPU ([native code](/docs/language/native-code); `--no-aot`: the `coil-embed` runner with the compiled program inside; `--emit obj` or `--emit lib`: a [linkable object or static library](/docs/language/native-code#linking-it-yourself) instead of an executable; `--link-static [STEM=]PATH`: link a C library statically for an `extern` block; `--strip-symbols` (`none`, `debug`, `all`): what the executable keeps, default `debug`; `--target-cpu` (`baseline`, `native` or a CPU such as `x86-64-v2`): [which CPUs it runs on](/docs/language/native-code#which-cpus-it-runs-on), default x86-64-v3 or Armv8.0; `--target wasm32-wasip1`: one `.wasm` for a WASI host, see [WebAssembly](/docs/language/native-code#webassembly)). |
| `coil test [path...]` | Run every test under each `path`, a directory or a `.coil` file (default `./tests`) and the examples in `///` docs. `--engine native\|wasm` picks what runs them (`native` by default). See [Test harness](/docs/language/test-harness). |
| `coil verify <file.coil>` | Prove `requires` / `ensures` [contracts](/docs/language/contracts) with an SMT solver. |
| `coil mutate` | Mutation testing: which small edits to your code no test notices. Runs on the [wasm engine](/docs/language/native-code#the-wasm-engine), where a step budget stops an edit that makes a test run forever. |
| `coil fmt [--check] [--fix] <file\|dir>…` | Format sources in place; `--check` only reports. `--fix` also makes [idiomatic rewrites](#idiomatic-rewrites). Keeps `//` and `///` comments. A legacy `.hy` file is written to its `.coil` name and the `.hy` removed. |
| `coil doc [path…]` | Generate documentation from `///` and `//!` comments: HTML (default), Markdown, man pages or JSON; `coil doc show <name>` and `coil doc search <words>` read docs in the terminal. See [Documentation](/docs/language/documentation). |
| `coil lsp` | Start the language server on stdin/stdout, for editors. |
| `coil debug <file.coil>` | Interactive debugger (`--dap` for IDEs, `-x script --batch` for scripts). |
| `coil dissect <file.coil> [--fn name]` | Print a symbol index and the MIR of the matching functions. `--hir`, `--effects` and `--ast` add those sections; `--expand` prints the file after macro expansion instead. |
| `coil natives dump [exe]` | Print the native-library lock embedded in a packaged executable. |
| `coil wire [recipe…]` | Run [wire](/docs/tools/wire), the build tool, with every argument passed on. It is looked up beside `coil`, then in `$COIL_HOME/bin` (`~/.coil/bin`), then on `PATH`. |
| `coil completions <shell>` | Print a tab-completion script for `bash`, `zsh`, `fish`, `powershell`, `elvish`, `nushell` or `clink` (Windows `cmd`); see [Tab completion](/packages/spool/install#tab-completion). |
| `coil -V` | Print the version. |

## Common flags

| Flag | Meaning |
|------|---------|
| `--root DIR` | Add a directory that `use` paths resolve against (repeatable). The [stdlib](/packages/stdlib/reference) is one: `--root ~/coil-stdlib/src`. See [Modules](/docs/language/modules). |
| `--package NAME=DIR` | DIR is a module root of dependency package NAME (repeatable). With any `--package`, each package resolves `use` on its own ([Packages](/docs/language/modules#packages)); spool passes these. |
| `--dep [FROM/]NAME[:PREFIX]` | The project (or package FROM) imports package NAME, under PREFIX when given: `use PREFIX::module` (repeatable). |
| `-A`, `--allow-read`, `--allow-write`, `--allow-net`, `--allow-env`, `--allow-exit` | Grant host access. A program gets none by default, and the compiler names the flag it is missing. See [Permissions](/docs/language/permissions). |
| `--allow-dload STEM` with `--dload-pin STEM=SHA256` or `--dload-trusted STEM` | Allow loading a native library at run time. See [Calling C](/docs/manual/tutorial/16-ffi). |
| `--release`, `--profile dev\|release\|size` | [Build profile](#build-profiles): `dev` by default (every optimization, every contract checked, full debug info); `release` for shipping (only `requires` checked, names and lines for backtraces; the default for `coil package`); `size` for smaller code. |
| `-g0`, `-g1`, `-g2` | How much debug information to keep. `-g2` (the default in the dev profile) gives panics full locations and is needed by `coil debug` and coverage. `--strip-debug` is `-g0`. |
| `--contracts all\|requires\|off` | Which [contract](/docs/language/contracts) checks run (default: the profile's). |
| `--auto-par on\|off` | Automatic fork-join of pure recursive calls and counted loops (`on` by default). `off` keeps a program sequential, for example for fair benchmark timing. |
| `--engine native\|wasm` | With `coil <file.coil>` or `coil run`: `wasm` runs on the [wasm engine](/docs/language/native-code#the-wasm-engine) instead of native code. A source file runs as lowered, unoptimized, unless a profile is given. |
| `--fold-calls on\|off` | Compute pure calls with constant arguments at compile time (`on` by default). |
| `--deny-warnings` | Treat warnings as errors, for CI. Warnings in dependency packages stay warnings, and [`#[allow(…)]`](/docs/language/syntax#allow) silences one on purpose. Also on `coil test`. |
| `--clone-budget N` | Most per-type clones of generic code one compile makes (4096 by default). Going past it stops the compile (error E0804). `0` makes no clones at all, so every call uses the generic's shared body, for testing those bodies. |
| `--comptime-read PATH`, `--comptime-net HOST`, … | What [compile-time code](/docs/language/comptime) may touch. |
| `--no-build-cache` | Compile even if the [build cache](#build-cache) holds the program. |

## Build profiles {#build-profiles}

A profile says how a program is built. Every profile runs every
optimization; they differ in which [contracts](/docs/language/contracts)
are checked and how much a panic can report:

| Profile | Contracts | Debug info | Default for |
|---------|-----------|------------|-------------|
| `dev` | all | `-g2` | `coil`, `coil run`, `coil compile`, `coil test` |
| `release` | `requires` | `-g1` | `coil package` |
| `size` | `requires` | `-g1` | (smaller code, for size-bound targets) |

`--release` is `--profile release`. `--contracts` and `-g` still change one
part of a profile. A project's own profiles live in its `coil.toml` as
`[profile.NAME]` tables, which [spool](/ecosystem/spool) turns into these
flags.

## Examples

```bash
# Run a file that uses the stdlib and reads files
coil --root ~/coil-stdlib/src --allow-read wc.coil notes.txt

# Compile once, run many times
coil compile --root ~/coil-stdlib/src app.coil -o app.ccoil
coil run app.ccoil

# Ship a single executable
coil package --root ~/coil-stdlib/src app.coil -o app
./app

# Tests, formatting
coil test --root ~/coil-stdlib/src tests
coil fmt --check src tests
coil fmt --fix src tests
```

Test blocks (`test("…") { … }`) are left out of `coil compile` and
`coil package` output; pass `--include-tests` to keep them.

## Idiomatic rewrites {#idiomatic-rewrites}

`coil fmt --fix` rewrites code that spells out what Coil has a construct
for, then formats it. A rewrite keeps what the program does and never makes
it slower. `coil fmt --fix --check` lists the rewrites, one
`file:line:column` line each, and changes nothing.

| Rule | From | To |
|------|------|----|
| `compound_assign` | `x = x + 1;` | `x += 1;` |
| `coalesce` | `match o { Some(v) => v, None => 0 }` | `o ?? 0` (`r.unwrap_or(0)` for a `Result`) |
| `question_mark` | `match r { Ok(v) => v, Err(e) => raise e }` | `r?` |
| `if_let` | a `match` whose other arm is `{}` | `if let Some(v) = o { … }` |
| `while_let` | `while true` around a `match` that breaks | `while let Some(v) = next() { … }` |
| `needless_bool` | `if c { return true; } else { return false; }` | `return c;` |
| `bool_comparison` | `if ready == true` | `if ready` |
| `negated_equality` | `!(a == b)` | `a != b` |
| `collapsible_if` | `if a { if b { … } }` | `if a && b { … }` |
| `collapsible_else_if` | `else { if b { … } }` | `else if b { … }` |
| `let_return` | `let x = f(); return x;` | `return f();` |
| `range_loop` | a counting `while` | `for i in 0..n { … }` |
| `iter_loop` | `for i in 0..xs.len()` that only reads `xs[i]` | `for x in xs { … }` |

To keep code as you wrote it, put it in a block marked `#[allow(rewrites)]`,
or name single rules. The attribute also goes on a function, a method, a
class or an enum:

```coil
fn steps(int n) -> int {
    let total = 0;
    #[allow(rewrites)]
    {
        let i = 0;
        while i < n {
            total = total + i;
            i = i + 1;
        }
    }
    return total;
}
```

## Build cache {#build-cache}

`coil <file.coil>` and `coil compile` keep each compiled program in
`~/.cache/coil/build` (or `$XDG_CACHE_HOME/coil/build`). When you run or compile the same file again
and nothing it was built from changed, coil loads the stored program
instead of compiling. A small program that uses the stdlib reruns in a few
milliseconds.

An entry belongs to one version of the file (its path and its contents),
one build of `coil`, and one set of flags. Different versions of a file can
compile at the same time without touching each other's entries. A hit also
needs every module the program uses to be unchanged, and no new file in the
directories those modules are in. Otherwise coil compiles again and
replaces the entry.

Some compiles are never cached:

- a compile that printed warnings, so they show again on the next run;
- a compile with [compile-time IO](/docs/language/comptime) grants;
- runs with `--opt-stats`;
- runs with `--engine wasm` or `--cow-report`.

`--no-build-cache` skips the cache for one command. Deleting the directory
is always safe. At most 256 programs are kept, and the least recently used
are dropped first.

## Code cache {#code-cache}

`coil <file.coil>` and `coil run` keep the machine code they make in
`~/.cache/coil/code` (or `$XDG_CACHE_HOME/coil/code`). A later run of the same
program on the same machine loads it instead of compiling, which takes a large
program's start from hundreds of milliseconds to a few. The same program means
the same MIR, so this helps a compile that the build cache skips too.

An entry belongs to one program, one build of `coil` and one CPU. An entry that
doesn't load is dropped with a warning, and the run compiles. `coil test`,
`--engine wasm` and packaged programs don't use the cache ([`coil package`
has its own](#package-cache)).

`--no-build-cache` skips it for one command, on `coil run` too. Deleting the
directory is always safe. At most 256 programs are kept, and the least recently
used are dropped first. What's stored runs as machine code, so only your user
can read the directory.

## Package cache {#package-cache}

`coil package` keeps the code it compiled in `~/.cache/coil/package` (or
`$XDG_CACHE_HOME/coil/package`). Packaging the same program again with the same
flags only links it, so changing a linked library or the output path still
takes effect. The same rules as for the [build cache](#build-cache) decide when
a program counts as unchanged. A WebAssembly package with C linked into it,
such as every Emscripten one, is not kept.

`--no-build-cache` skips it for one command. Deleting the directory is always
safe. At most 32 packages are kept, and the least recently used are dropped
first.

## Toolkit binaries

`coil` starts other programs for some commands. The release archive holds
these; keep them in the same directory:

| Binary | Used by |
|--------|---------|
| `coil-test` | `coil test`, `coil mutate` |
| `coil-debug` | `coil debug` |
| `coil-dissect` | `coil dissect` |
| `coil-embed` | `coil package --no-aot` (the runner the program is embedded in) |

The formatter, the documentation generator, the language server and the
contract prover come from
[spool's releases](https://github.com/ardax-corp/spool/releases), so they can
be newer than your `coil`. `spool setup` installs them and `spool self-update`
updates them, with `coil` or alone with `--tools-only`. Without spool, unpack
`coil-tools-<triple>.tar.gz` next to `coil`.

| Binary | Used by |
|--------|---------|
| `coil-fmt` | `coil fmt` |
| `coil-doc` | `coil doc` |
| `coil-lsp` | `coil lsp` |
| `coil-verify` | `coil verify` |

`coil` looks for them in its own directory, then in `$COIL_HOME/bin`
(`~/.coil/bin`), then on `PATH`.

## Files

| Extension | Meaning |
|-----------|---------|
| `.coil` | Coil source |
| `.ccoil` | Compiled archive: the program's MIR and data |
| `.hy`, `.hyc` | Source and archive names from before the rename. Coil still reads `.hy` sources and runs `.hyc` archives from a compatible runtime, but writes only `.coil` and `.ccoil`. `coil fmt` renames `.hy` files to `.coil`. |
