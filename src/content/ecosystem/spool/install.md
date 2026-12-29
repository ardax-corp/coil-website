---
title: "Install"
description: "Install spool on Linux (glibc or musl), macOS or Windows, fetch coil with it, keep everything up to date, and uninstall."
order: 0
---

# Installing spool

spool is one executable. It needs a coil toolchain at run time, and it can fetch
it for you with `spool setup`. A full install puts three things on your
machine:

| What | Where | Comes from |
|------|-------|------------|
| `spool` | `~/.local/bin` (any directory on `PATH`) | a [spool release](https://github.com/ardax-corp/spool/releases) |
| `coil` and its helpers (`coil-test`, `coil-debug`, `coil-dissect`, `coil-embed`) | `~/.coil/bin` | a [coil-lang release](https://github.com/ardax-corp/coil-lang/releases), via `spool setup` |
| `coil-fmt`, `coil-doc`, `coil-lsp` and `coil-verify` (`coil fmt`, `coil doc`, `coil lsp`, `coil verify`) | `~/.coil/bin` | the same [spool release](https://github.com/ardax-corp/spool/releases), via `spool setup` |

There is no global standard library. Each project declares coil-stdlib as a
dependency (`spool new` adds it), and spool fetches the version that project
locks into its shared cache. See [The stdlib](/packages/spool/manifest#the-stdlib).

## Releases: edge and tagged

Both spool and coil-lang publish two kinds of release:

- **`edge`**: a rolling pre-release, rebuilt from `main` after every green CI
  run. The tag moves and the archives are replaced on every build, so it is a
  snapshot, not a stable release. Download URLs look like
  `https://github.com/ardax-corp/spool/releases/download/edge/<archive>`.
- **Tagged releases** (`v0.3.0`, …): pushing a `v*` tag builds the same
  archives, with the same names, into a release of its own that never changes.
  URLs look like `…/releases/download/v0.3.0/<archive>`, and
  `…/releases/latest/download/<archive>` always points at the newest one.

**Neither spool nor coil-lang has a tagged release yet**, so today every
install comes from `edge`. `spool setup` defaults to the `stable` channel
(the newest tagged coil-lang release); while there is none, it says so and
uses `edge` instead. The steps below pass `--channel edge` explicitly.

Every release also carries a `SHA256SUMS` file listing the checksum of each
archive. Check your download against it; `spool setup` refuses a coil archive
that does not match.

## Platforms

| Platform | spool archive | coil archive | `spool setup` |
|----------|---------------|--------------|---------------|
| Linux x86-64, glibc | `spool-x86_64-unknown-linux-gnu.tar.gz` | `coil-x86_64-unknown-linux-gnu.tar.gz` | yes |
| Linux ARM64, glibc | `spool-aarch64-unknown-linux-gnu.tar.gz` | `coil-aarch64-unknown-linux-gnu.tar.gz` | yes |
| Linux x86-64, musl (Alpine) | `spool-x86_64-unknown-linux-musl.tar.gz` | `coil-x86_64-unknown-linux-musl.tar.gz` | yes |
| macOS, Apple silicon | `spool-aarch64-apple-darwin.tar.gz` | `coil-aarch64-apple-darwin.tar.gz` | yes |
| macOS, Intel | `spool-x86_64-apple-darwin.tar.gz` | `coil-x86_64-apple-darwin.tar.gz` | yes |
| Windows x86-64 | `spool-x86_64-pc-windows-gnu.tar.gz` | `coil-x86_64-pc-windows-gnu.tar.gz` (also as `.zip`) | yes, from [Git Bash or MSYS2](#windows) |

Each spool archive holds the `spool` executable (`spool.exe` on Windows); the
release also carries it bare, as `spool-<triple>` (`spool-<triple>.exe`). Each coil archive holds one directory,
`coil-<triple>/`, with `coil` and its helpers.

Not sure which Linux you have? `ldd --version 2>&1 | head -n 1` mentions
`musl` on a musl system; anything else is glibc.

## Linux and macOS

You need `curl`, `tar` and `git` (spool clones the stdlib and your git
dependencies with it).

**1. Download and check spool.** Set `TRIPLE` to your row of the table:

```bash
TRIPLE=x86_64-unknown-linux-gnu   # or aarch64-unknown-linux-gnu, x86_64-unknown-linux-musl, aarch64-apple-darwin, x86_64-apple-darwin
BASE=https://github.com/ardax-corp/spool/releases/download/edge
cd "$(mktemp -d)"
curl -fLO "$BASE/spool-$TRIPLE.tar.gz" -O "$BASE/SHA256SUMS"
grep " spool-$TRIPLE.tar.gz\$" SHA256SUMS | sha256sum -c -
```

On macOS, use `shasum -a 256 -c -` in place of `sha256sum -c -`. On Alpine,
install the tools first with `apk add curl tar git`. The check
prints `spool-<triple>.tar.gz: OK`; stop if it does not.

**2. Unpack it onto your `PATH`:**

```bash
mkdir -p ~/.local/bin
tar xzf "spool-$TRIPLE.tar.gz" -C ~/.local/bin
```

**3. Fetch coil:**

```bash
~/.local/bin/spool setup --channel edge
```

`spool setup` picks the coil archive for your machine (the musl one on a
musl system) from the coil-lang
release of that channel, checks it against the release's `SHA256SUMS`,
unpacks it into `~/.coil/bin`, and runs `coil --version` on it before
swapping it in. The new toolkit replaces the old one only once it is
complete, so a failed download leaves your previous install working.

| Option | Effect |
|--------|--------|
| `--channel edge` | the rolling coil-lang `edge` release |
| `--channel stable` (default) | the newest tagged coil-lang release; with no `--channel` or `COIL_CHANNEL` it falls back to `edge` while none exists |
| `--channel v0.3.0` | that tagged release |
| `COIL_CHANNEL=edge` | the channel, when `--channel` is not given |
| `COIL_HOME=DIR` | install into `DIR` instead of `~/.coil` (see [Custom locations](#custom-locations)) |

**4. Put it on your `PATH`** and [verify](#verify) the install.

## Windows

spool runs on Windows from a POSIX shell: it drives `git` and other tools
through `sh`. Use [Git for Windows](https://gitforwindows.org/)' Git Bash or an
[MSYS2](https://www.msys2.org/) shell, and follow the
[Linux and macOS](#linux-and-macos) steps there with
`TRIPLE=x86_64-pc-windows-gnu`. Use `sha256sum -c -` as on Linux, and run
`~/.local/bin/spool.exe setup --channel edge`: `spool setup` sees the
Windows shell (`uname -s` says `MINGW64_NT-…`, `MSYS_NT-…` or `CYGWIN_NT-…`),
installs `coil-x86_64-pc-windows-gnu.tar.gz` into `~/.coil/bin`, and checks it
against the release's `SHA256SUMS`.

Native builds (`spool build`, `coil package`) link with a MinGW-w64 `gcc`:
in MSYS2, `pacman -S mingw-w64-ucrt-x86_64-toolchain mingw-w64-ucrt-x86_64-lld`
and build from the UCRT64 shell. [WSL](https://learn.microsoft.com/windows/wsl/install)
with the Linux steps inside it works too.

For plain `coil` without spool, use the toolkit's `.zip`. In
PowerShell:

```powershell
$base = "https://github.com/ardax-corp/coil-lang/releases/download/edge"
mkdir "$HOME\.coil" -Force; cd "$HOME\.coil"
curl.exe -fLO "$base/coil-x86_64-pc-windows-gnu.zip" -O "$base/SHA256SUMS"
(Get-FileHash coil-x86_64-pc-windows-gnu.zip -Algorithm SHA256).Hash.ToLower()
Select-String coil-x86_64-pc-windows-gnu.zip SHA256SUMS   # the two hashes must match
tar -xf coil-x86_64-pc-windows-gnu.zip
Rename-Item coil-x86_64-pc-windows-gnu bin
git clone --depth 1 https://github.com/ardax-corp/coil-stdlib.git stdlib
```

Add `%USERPROFILE%\.coil\bin` to your user `PATH`, from PowerShell:

```powershell
[Environment]::SetEnvironmentVariable('Path', "$HOME\.coil\bin;" + [Environment]::GetEnvironmentVariable('Path', 'User'), 'User')
```

(or Settings → System → About → Advanced system settings → Environment
Variables), then open a new terminal. For tab completion of `coil`, see
[Tab completion](#tab-completion). Without spool, pass the
stdlib yourself: `coil --root $HOME\.coil\stdlib\src hello.coil`.
`tar -xf` is Windows' built-in `tar`; use it rather than Explorer's
"Extract all", since edge archives built before coil-lang#2051 are a tar
under the `.zip` name.

## From source

On a platform without a prebuilt spool (other Unix systems, or to build from a checkout),
build it with spool's bootstrap script. It needs `git`, `sh` and `curl`:

```bash
git clone https://github.com/ardax-corp/spool.git
cd spool
./bootstrap.sh --channel edge --install
```

That builds spool, downloads coil from the coil-lang `edge`
release when there is an archive for your machine, and installs `spool`
to `~/.local/bin` and coil to `~/.coil/bin`. Where there is no coil archive (or with `--from-source`),
it builds coil from source, which needs a Rust toolchain plus the
PCRE2 development files (`libpcre2-dev` on Debian and Ubuntu,
`brew install pcre2 pkg-config` on macOS). `./bootstrap.sh` without
`--install` only builds `target/spool`.

## PATH

spool finds coil in `~/.coil/bin` even when it is not on your `PATH`, but you
need that directory (and the one holding `spool`, if you put it elsewhere)
on `PATH` to type `coil` and `spool`. `spool setup` checks, and tells you
the line to add for your shell; `spool setup --path` adds it for you, to the
start-up file of the shell `$SHELL` names (`--shell NAME` picks another):

| Shell | Start-up file | Line |
|---|---|---|
| bash | `~/.bashrc` (`~/.bash_profile` on macOS) | `export PATH="$HOME/.coil/bin:$PATH"` |
| zsh | `~/.zshrc` (`$ZDOTDIR/.zshrc`) | `export PATH="$HOME/.coil/bin:$PATH"` |
| fish | `~/.config/fish/conf.d/coil.fish` | `fish_add_path -g ~/.coil/bin` |
| nushell | `~/.config/nushell/config.nu` | `$env.PATH = ($env.PATH \| prepend ($nu.home-path \| path join .coil bin))` |
| elvish | `~/.config/elvish/rc.elv` | `set paths = [~/.coil/bin $@paths]` |
| PowerShell | `$PROFILE` | `$env:PATH = "$HOME/.coil/bin" + [IO.Path]::PathSeparator + $env:PATH` |
| tcsh, csh | `~/.tcshrc` | `set path = (~/.coil/bin $path)` |
| sh and others | `~/.profile` | `export PATH="$HOME/.coil/bin:$PATH"` |

In fish, `fish_add_path ~/.coil/bin` run once also persists. On Windows, see
[Windows](#windows). Open a new terminal for the change to take effect;
`spool doctor` says whether it did (its Shell panel).

## Tab completion

`coil` and `spool` complete their commands, flags and flag values on
<kbd>Tab</kbd> in bash, zsh, fish, nushell, elvish and PowerShell. The
simplest way is to let spool set it up:

```bash
spool setup --completions
```

That writes the scripts for your shell into `~/.coil/completions` and loads
them from the start-up file in the table above. `spool self-update` rewrites
them after an update, so new flags complete too. Without `--completions`,
`spool setup` prints the lines to add.

To do it by hand, `coil completions SHELL` and `spool completions SHELL`
print the scripts (`bash`, `zsh`, `fish`, `powershell`, `elvish`, `nushell`,
`clink`):

```bash
# bash (~/.bashrc), zsh (~/.zshrc, after compinit)
source <(coil completions bash)
source <(spool completions bash)
```

```fish
# fish: the completions directory loads them on demand
coil completions fish > ~/.config/fish/completions/coil.fish
spool completions fish > ~/.config/fish/completions/spool.fish
```

```powershell
# PowerShell ($PROFILE), on Windows too
coil completions powershell | Out-String | Invoke-Expression
```

On Windows, `cmd.exe` completes with [Clink](https://chrisant996.github.io/clink/):
save `coil completions clink` as `coil.lua` in a Clink scripts directory
(`clink info` lists them). `spool test`, `spool infect`, `spool debug` and
`spool dissect` complete the flags of your installed coil's `coil test`,
`coil mutate`, `coil debug` and `coil dissect`.

## Verify

```bash
spool --version      # spool 0.2.0
coil --version       # coil 0.1.0
spool doctor
```

`spool doctor` reports which coil it found and whether `git`,
`sh`, `curl` and `tar` are there, plus the features of your coil that spool
uses (`coil mutate`, `coil test --json`), and in its Shell panel whether
coil and spool are on your `PATH` and completions load (with the line that
fixes each warning, for your shell). Every line should say `ok`:

```text
  [ok     ] coil /home/you/.coil/bin/coil (coil 0.1.0)
  [ok     ] coil mutate (spool infect)
  [ok     ] coil test --json (rendered spool test / coverage)
  [ok     ] git /usr/bin/git
  …
```

Then build something:

```bash
spool new hello && cd hello
spool run            # hello from hello
```

## Updating

| To update | Run |
|-----------|-----|
| everything `spool setup` installed | `spool self-update` |
| coil with `coil-fmt`, `coil-doc`, `coil-lsp` and `coil-verify` | `spool self-update --coil-only` |
| `coil-fmt`, `coil-doc`, `coil-lsp` and `coil-verify` alone | `spool self-update --tools-only` |
| spool itself | `spool self-update --spool-only` |
| a project's dependencies, the stdlib included | `spool update` (or `spool update stdlib`) inside the project; see [Commands](/packages/spool/commands) |

`spool self-update` stays on the channel `spool setup` used (`--channel`
switches it) and downloads only what changed. `spool outdated` shows which dependencies
have newer versions; it does not check spool or coil.

## Custom locations

`COIL_HOME=DIR spool setup` installs into `DIR` instead of `~/.coil`. spool
itself only looks in `~/.coil`, so point it at the result:

```bash
export COIL="$DIR/bin/coil"
```

The lookup order is: coil from `$COIL`, then `coil` on `PATH`, then
`~/.coil/bin/coil`. `COIL_LANG_URL` makes `spool setup` download from another
repository (a fork or a mirror), and `COIL_STDLIB_REPO` changes the stdlib URL
`spool new` writes into new projects.

## Uninstalling

Remove the binaries, the toolchain and the caches:

```bash
rm -f ~/.local/bin/spool
rm -rf ~/.coil                # coil and the natives cache
rm -rf ~/.cache/coil          # spool's shared git cache (or $XDG_CACHE_HOME/coil)
rm -rf ~/.config/coil         # spool's config file, if you created one
```

If you moved any of these with `COIL_HOME` or `XDG_CACHE_HOME`, remove
those directories instead, and drop the `PATH`
lines from your shell's startup file. Inside projects, `spool clean --all`
removes `target/` and `.spool/`.
