---
title: Getting started
description: Install coil and spool, run your first program, and set up a project with tests.
---

# Getting started

Try Coil in the [playground](/playground) without installing anything, or
spend about ten minutes setting up a local project with tests.

- **New to Coil?** [Install the tools](#install) on Linux or macOS, or follow the [Windows instructions](/packages/spool/install#windows).
- **Already installed?** [Run your first program](#your-first-program) or start the [tutorial](/docs/manual/tutorial/01-basics).

## Install

Coil comes in three parts:

- **coil**, the compiler and runtime, with its helpers (formatter, test
  runner, language server, debugger).
- **coil-stdlib**, the standard library: collections, text, file IO and more.
  It is plain Coil source that the compiler reads.
- **spool**, the project manager. It creates projects, fetches dependencies
  and runs `coil` with the right flags.

The binaries come from the `edge` releases. Coil has no tagged release yet;
`edge` is a snapshot rebuilt from the main branch after every green CI run.
The steps below are the short version for Linux and macOS.
[Installing spool](/packages/spool/install) has every platform (including
musl Linux and Windows), tagged releases, updating and uninstalling.

### From the release binaries

Choose the value for `TRIPLE` in the first command below.

| Platform | `TRIPLE` |
| --- | --- |
| Linux, x86-64 (glibc) | `x86_64-unknown-linux-gnu` |
| Linux, ARM64 (glibc) | `aarch64-unknown-linux-gnu` |
| Alpine Linux, x86-64 (musl) | `x86_64-unknown-linux-musl` |
| macOS, Apple silicon | `aarch64-apple-darwin` |
| macOS, Intel | `x86_64-apple-darwin` |

**1. spool.** Download it from the
[spool edge release](https://github.com/ardax-corp/spool/releases/tag/edge),
check it against `SHA256SUMS` and unpack it onto your `PATH`:

```bash
TRIPLE=x86_64-unknown-linux-gnu
BASE=https://github.com/ardax-corp/spool/releases/download/edge
mkdir -p ~/.local/bin
(
  set -e
  workdir=$(mktemp -d)
  cd "$workdir"
  curl -fLO "$BASE/spool-$TRIPLE.tar.gz" -O "$BASE/SHA256SUMS"
  awk -v file="spool-$TRIPLE.tar.gz" '$2 == file { print }' SHA256SUMS > checksum
  if command -v sha256sum >/dev/null; then
    sha256sum -c checksum
  else
    shasum -a 256 -c checksum
  fi
  tar xzf "spool-$TRIPLE.tar.gz" -C ~/.local/bin
)
```

**2. coil.** spool fetches it into `~/.coil`, where it looks for it:

```bash
~/.local/bin/spool setup --channel edge
```

It downloads the coil toolkit for your platform from the
[coil edge release](https://github.com/ardax-corp/coil-lang/releases/tag/edge),
refuses it unless it matches the release's `SHA256SUMS`, and unpacks it into
`~/.coil/bin` with its helpers (`coil-test`, `coil-debug`, …) next to `coil`,
along with the formatter, documentation generator and language server
(`coil-fmt`, `coil-doc`, `coil-lsp`, `coil-verify`) and [wire](/docs/tools/wire), the build tool (`--no-wire` skips it).
Run it again to update coil. There is no global standard library: each
project declares it as a dependency, and `spool new` adds it (see
[A project with spool](#a-project-with-spool)). Without `--channel`, spool uses the newest
tagged release (`stable`), and falls back to `edge` while coil has none.

**3. Check.** Put both directories on your `PATH`:

```bash
export PATH="$HOME/.coil/bin:$HOME/.local/bin:$PATH"
coil -V
spool doctor
```

`spool doctor` checks that it can find coil, git and curl, and whether
coil is on your `PATH` (with the line to add for your shell if not).
`spool setup --path --completions` adds `~/.coil/bin` to `PATH` and turns on
tab completion for `coil` and `spool` in your shell; see
[PATH](/packages/spool/install#path) and
[Tab completion](/packages/spool/install#tab-completion). spool looks for
coil in `$COIL`, then on `PATH`, then in `~/.coil/bin/coil`.

### With the bootstrap script

To do all of it in one command, use spool's bootstrap script. It needs `git`,
`sh` and `curl`:

```bash
git clone https://github.com/ardax-corp/spool.git
cd spool
./bootstrap.sh --channel edge --install
```

That builds spool, downloads the prebuilt coil from the edge release, and
installs `coil` to `~/.coil/bin` and `spool` to `~/.local/bin`. Then set `PATH` and run `spool doctor` as in step 3.

Without `--channel edge`, or on a platform without a prebuilt coil, the
script builds coil from source, which needs a Rust toolchain and PCRE2
headers.

## Your first program

The quickest way is a spool project:

```bash
spool new hello
cd hello
spool run
```

`spool new` creates the project and `spool run` builds and runs it, printing
a greeting from the generated `src/main.coil`.
[A project with spool](#a-project-with-spool) below shows the layout.

A program does not need a project, though. Put this in a loose file called
`hello.coil`:

```coil
use io::sync::{println};

fn main() {
    println("Hello, world!")?;
}
```

Output:

```text
Hello, world!
```

`coil` compiles the file in memory and runs it. Plain `coil` needs a copy of
the standard library to compile against; clone it once:

```bash
git clone https://github.com/ardax-corp/coil-stdlib.git ~/coil-stdlib
coil --root ~/coil-stdlib/src hello.coil
```

`--root` tells the compiler where to find modules: `println` lives in the
stdlib module `io::sync`, and the stdlib is source code in
`~/coil-stdlib/src`. `coil` does not look for the stdlib on its own. In a
spool project the stdlib is a dependency like any other, locked to a version
in `coil.lock`, and spool adds its root, and your project's `src/`, for
you.

A few things to notice:

- Every program starts at `fn main()`.
- `use io::sync::{println};` imports `println`. Nothing is imported
  implicitly except a small [prelude](/docs/reference/prelude) (`Vec`,
  `Option`, `Result` and a few traits).
- Printing can fail (for example when the output is a closed pipe), so
  `println` returns a `Result`. The `?` after the call passes a failure up to
  the caller. In `main` that ends the program with the error. The
  [error handling chapter](/docs/manual/tutorial/06-error-handling) explains
  this properly; until then, write `println(…)?;`.

## A project with spool

```bash
spool new hello
cd hello
spool run
```

`spool new` creates this layout:

```text
hello/
├── coil.toml        # name, version, entry file, dependencies
├── src/
│   └── main.coil      # fn main() lives here
└── tests/
    └── main.coil      # tests run by `spool test`
```

`spool run` compiles `src/main.coil` into a single executable in
`target/hello` and runs it. spool adds the stdlib root and your project's
`src/` for you, so `use` paths just work.

The standard library is a dependency of the project, declared in
`coil.toml` like any other:

```toml
[dependencies]
stdlib = { git = "https://github.com/ardax-corp/coil-stdlib.git", version = "latest" }
```

`latest` follows the stdlib's newest commit, and the first build locks the
commit it got in `coil.lock`. spool warns about it on every install, because
`spool update` can then move you onto breaking changes: once the project
works, pin it with `rev = "<commit>"` (the commit in `coil.lock`). Each
project has its own stdlib version, so projects on different versions never
interfere.

The other commands you will use daily:

| Command | What it does |
|---------|--------------|
| `spool run -- ARGS` | Build and run, passing `ARGS` to the program |
| `spool test` | Run the tests in `tests/` |
| `spool fmt` | Format `src/` and `tests/` |
| `spool check` | Compile without running |
| `spool add NAME --git URL` | Add a dependency (see [Packages](/packages)) |

## Tests

Tests are ordinary Coil files under `tests/`. Each `test("…") { … }` block is
one case:

```coil
use tests::assert;

fn double(int n) -> int {
    return n * 2;
}

test("double doubles") {
    assert!(double(21) == 42);
}
```

`spool test` (or `coil test --root ~/coil-stdlib/src tests`) runs every case
and reports the ones that fail. The examples in your `///` documentation
comments run as tests too. [Chapter 11](/docs/manual/tutorial/11-testing)
covers testing in detail.

## Editor support

The language server gives you errors as you type, hover documentation, go to
definition and completion. In a spool project, point your editor's LSP client
at `spool lsp`; for loose files, use `coil lsp`. Any editor with a generic
LSP client works (Neovim, Helix, Zed, VS Code with a generic LSP extension).

## Permissions

A Coil program cannot touch files, the network, environment variables or
other processes unless you allow it. If `notes.coil` reads a file, running it
without permission fails at compile time and tells you which flag it needs:

```bash
coil --root ~/coil-stdlib/src --allow-read notes.coil
```

`-A` allows everything. In a spool project, grants go in `coil.toml`. See
[Permissions](/docs/language/permissions).

## Where to go next

- The [tutorial](/docs/manual/tutorial/01-basics) teaches the language
  chapter by chapter, from variables to tasks, threads and macros.
- The [reference](/docs/reference) has a page for every module, type and
  function, with examples.
- [Command line](/docs/language/cli) lists every `coil` command and flag.
