---
title: "Cross-compiling: `--target`"
description: "Build a native executable for Windows, macOS or another Linux, or a library for an Android or iOS app or a WebAssembly page, from any machine, with no C compiler or SDK: coil links it with lld and a link kit for the target, which spool installs."
---

# Cross-compiling

`coil package` builds a native executable for the machine it runs on. With
`--target`, it builds one for another operating system or CPU instead, from
any machine: a Windows `.exe` and a macOS binary from Linux, or a static
Linux binary from a Mac. You install no C compiler, zig, clang or SDK. Coil
compiles the program for the target and links it itself with
[lld](https://lld.llvm.org), using a small *link kit* for that target.

```sh
spool target add x86_64-pc-windows-gnu
spool build --target x86_64-pc-windows-gnu   # target/x86_64-pc-windows-gnu/app.exe
```

## Targets

| Target | Builds | Notes |
|---|---|---|
| `x86_64-unknown-linux-musl` | from any machine | fully static: runs on any Linux distribution |
| `aarch64-unknown-linux-musl` | from any machine | fully static, 64-bit ARM |
| `x86_64-pc-windows-gnu` | from any machine | a Windows `.exe` (UCRT) |
| `aarch64-apple-darwin` | from any machine | Apple silicon, ad-hoc signed |
| `x86_64-apple-darwin` | from any machine | Intel Macs, ad-hoc signed |
| `aarch64-linux-android`, `x86_64-linux-android` | from any machine | `--emit shared`: the `.so` an Android app loads (API 28 and later); see [Android, iOS and the browser](/docs/language/mobile-and-web#android) |
| `aarch64-apple-ios`, `aarch64-apple-ios-sim` | from any machine, no kit | `--emit lib`: a static library Xcode links into the app; see [iOS](/docs/language/mobile-and-web#ios) |
| `wasm32-wasip1` | from any machine | one `.wasm` for wasmtime, Node or a WASI shim; C linked into it with `--link-static` |
| `wasm32-wasip1-threads` | from any machine | the same for wasi-threads hosts (wasmtime with threads on): `thread::spawn` and auto-par on threads |
| `wasm32-unknown-emscripten` | from any machine, with emsdk | a page, its script and `.wasm` that run the program on a canvas; see [the browser](/docs/language/mobile-and-web#the-browser); `--threads` for web workers |
| `x86_64-unknown-linux-gnu`, `aarch64-unknown-linux-gnu` | on that Linux only | the host build, linked with `cc` against the system's glibc; from elsewhere, use the musl target |
| `x86_64-pc-windows-msvc` | on Windows only | Microsoft's libraries cannot be shipped in a kit; from elsewhere, use `x86_64-pc-windows-gnu` |

For Linux, a static musl build is the one to hand to other people: it has no
glibc version to match. A glibc build is what `coil package` makes on Linux
without `--target`. Because a musl executable is fully static, it loads no
shared library: every `extern` block's library goes in with `--link-static`.

`spool target list --available` shows which targets the release has kits
for. macOS binaries are ad-hoc signed, so they run on the Mac you copy them
to. Signing with a Developer ID and notarizing, for distribution, stay with you.

Executables target a baseline CPU of the target's architecture (x86-64-v3, or
Armv8.0), so they run on machines other than yours; `--target-cpu` picks
another CPU level (see [Native code](/docs/language/native-code)).
`--target-cpu native` describes the machine you build on, so coil refuses it
with another target.

A platform not on this list, such as an in-house board or a device with a
private SDK, can be described in a file: see
[Platforms of your own](/docs/language/new-platforms).

## Code for one target {#code-for-one-target}

When part of a program only makes sense on some systems, wrap it in
[`comptime if`](/docs/language/comptime#comptime-if). With `--target`, the
conditions read the target, not the machine you build on, and only the
branch for the target is typechecked:

```coil ignore
use target;

comptime if target::os() == "macos" {
    extern "CoreServices" {
        // FSEvents functions
    }
} else if target::os() == "linux" {
    extern "c" {
        fn inotify_init1(int flags) -> int;
    }
}
```

To check that another target's branch compiles without linking it, build
an object file: `coil package --target x86_64-pc-windows-gnu --emit obj`.

## With spool

[spool](https://github.com/ardax-corp/spool) installs kits and passes the
flags:

```sh
spool target add x86_64-pc-windows-gnu aarch64-apple-darwin
spool target list            # the host, lld, and each installed kit
spool target list --available   # the kits the release has
spool build --target aarch64-apple-darwin
spool target remove aarch64-apple-darwin
```

- `spool target add` downloads `coil-target-<triple>.tar.gz` from the coil
  release your coil came from, checks it against the release's
  `SHA256SUMS`, and unpacks it into `~/.coil/targets/<triple>`.
- A kit links only with the coil build that made it. `spool target add`
  refuses a kit from another build, and `spool self-update` downloads every
  installed kit again when it updates coil.
- `spool build --target TRIPLE` writes `target/<triple>/<name>` (with `.exe`
  for Windows). `[package] kind = "lib"` takes `--target` too; a `module`
  (`.ccoil`) runs on every target as it is.
- An app for a platform that starts it itself is built as what that platform
  takes: `lib<name>.so` for Android, `lib<name>.a` and its header for iOS, a
  `.html` page for Emscripten ([Mobile and the web](/docs/language/mobile-and-web)).
  `--target ./board.toml` builds a static library for a
  [platform of your own](/docs/language/new-platforms).
- `spool doctor` shows the targets in its Targets panel.

`[targets.NAME]` in `coil.toml` gives a target a short name. `emit`
(`exe`, `shared` or `lib`) chooses what an app is built as there:

```toml
[targets.android]
target = "aarch64-linux-android"

[targets.board]
target = "./board.toml"
emit = "lib"
```

`spool build --target android` then writes into `target/android/`.

### Native libraries

A cross build links its native libraries statically: a shared library spool
has on your machine is for your machine. Give each `[[ffi.native]]` row a
prebuilt archive per target, with `{target}` in its URL and a hash for each
triple:

```toml
[[ffi.native]]
name = "pre"
version = "0.1.0"
static_url = "https://example.com/pre/{target}/libpre.a"
static_sha256 = { x86_64-unknown-linux-musl = "…", x86_64-pc-windows-gnu = "…", aarch64-apple-darwin = "…" }
```

`spool download --target TRIPLE` fetches them ahead of the build. A row with
only a shared library (`path`), or a `static` archive built on your machine,
stops a cross build with an error that names it. coil-tls, coil-crypto and
coil-regex publish archives for every target.

## Without spool

```sh
coil package --target x86_64-pc-windows-gnu app.coil -o app.exe
coil package --target aarch64-apple-darwin --emit lib app.coil -o libapp.a
coil targets              # every target, its kit and the lld coil found
coil targets --build-id   # the build id a kit must carry
coil targets --json       # the same as JSON, for scripts
```

`-o` is written as given: name a Windows executable `.exe` yourself.
`--emit obj|lib` and `--no-aot` (the target's JIT runner, from its kit) take
`--target` too. `--emit` needs no kit, since nothing is linked. An executable and
`--no-aot` need the target's kit, and coil says where to get one when it is
missing. Instead of a kit, `CC` can name a C compiler for the target
(`CC=aarch64-linux-gnu-gcc`), which links an executable for the glibc targets
too.

`coil targets --json` prints one object: `build_id`, `host`, `lld` (its path,
or `""`), and `targets`, a list of `{ "triple", "dir", "ok", "reason" }`
with the kit's directory (`""` when none is installed) and why it cannot be
used.

coil looks for a target's kit in `COIL_TARGETS_DIR/<triple>`,
`targets/<triple>` beside `coil`, `$COIL_HOME/targets/<triple>`, then
`~/.coil/targets/<triple>`. A kit is the release asset
`coil-target-<triple>.tar.gz` unpacked there: coil's runtime for the target,
its startup objects, the C library or the stubs and import libraries the
target links against, and a `kit.toml` that names the coil build it belongs
to. lld comes with coil (`targets/lld/` beside it); `COIL_LLD` names
another, and `ld.lld` on `PATH` is the last resort.
