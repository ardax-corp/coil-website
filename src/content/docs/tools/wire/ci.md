---
title: "wire in CI"
description: "Run wire in continuous integration: install coil, spool and wire on the runner, build with --strict, keep .wire/ between runs so earlier builds are restored, and make sure tests still run."
---

# wire in CI

A CI job needs three things: coil, spool and wire on the runner, a build
with `--strict`, and (to make later runs fast) the `.wire/` directory kept
between runs.

## A GitHub Actions job

```yaml
name: build

on: [push, pull_request]

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      # spool from its edge release, checked against SHA256SUMS; then
      # `spool setup` installs coil and wire beside it in ~/.coil/bin.
      - name: Install coil, spool and wire
        run: |
          TRIPLE=x86_64-unknown-linux-gnu
          BASE=https://github.com/ardax-corp/spool/releases/download/edge
          cd "$(mktemp -d)"
          curl -fsSLO "$BASE/spool-$TRIPLE.tar.gz" -O "$BASE/SHA256SUMS"
          grep " spool-$TRIPLE.tar.gz\$" SHA256SUMS | sha256sum -c -
          tar xzf "spool-$TRIPLE.tar.gz"
          ./spool setup --channel edge
          echo "$HOME/.coil/bin" >> "$GITHUB_PATH"

      # wire's records and output store, from the last run on this branch
      # (or any branch, as a fallback).
      - uses: actions/cache@v4
        with:
          path: .wire
          key: wire-${{ runner.os }}-${{ github.ref_name }}-${{ github.sha }}
          restore-keys: |
            wire-${{ runner.os }}-${{ github.ref_name }}-
            wire-${{ runner.os }}-

      - name: Dependencies
        run: spool install --locked

      - name: Build
        run: wire --strict -B test
```

What each part does:

- **Install.** `spool setup --channel edge` puts coil, its helpers, spool
  itself and wire in `~/.coil/bin`, each checked against its release's
  `SHA256SUMS`. On macOS, take `aarch64-apple-darwin` (or
  `x86_64-apple-darwin`) and check with `shasum -a 256 -c -`. On Windows,
  follow [Installing spool](/packages/spool/install#windows). Pin a channel
  or tag once you need builds that do not move.
- **`--strict`** runs one step at a time and fails any step that writes a
  file outside its `out` (see
  [Undeclared writes](/docs/tools/wire/running#undeclared-writes)). A CI run
  is where an undeclared output should be caught, before it makes someone's
  local build use a stale file.
- **No progress line.** wire turns it off when `CI` is set, which every
  common CI service does, so logs hold one line per recipe. `--plain` does
  the same anywhere.
- **Exit status.** `1` when a step failed and `2` for a bad `wire.toml` or
  command line, so the job fails either way.

## Keeping `.wire/` between runs

Caching `.wire/` keeps wire's records and its
[output store](/docs/tools/wire/caching#the-output-store). On the next run
the checkout has no `target/`, so the outputs are missing, but every recipe
whose key matches an earlier build is restored from the store instead of
running:

```text
[1/6] gen  restored from the store
[2/6] info  restored from the store
[3/6] hello  restored from the store
[4/6] assets  restored from the store
wire: 0 ran, 4 restored, 2 up to date
```

Things to know:

- **Same paths.** The flags spool gives coil hold absolute paths, so a
  `coil.*` step's key matches only when the project sits at the same path
  as when it was built. CI runners check out to the same directory each
  time, so this holds there; it is why a store copied to another machine
  path rebuilds instead.
- **Fresh file times are fine.** A checkout gives every file a new
  modification time, so wire hashes each input once more; the contents are
  the same, so the keys are too.
- **Size.** The store is cut to `[wire] cas_limit_mb` (2048 MiB by default)
  after each build. Lower it if your CI cache has a smaller quota, or set
  `cas = false` on recipes whose outputs are cheap to rebuild and large to
  keep.

## Making sure tests run

A `coil.test` recipe is cached like any other: when nothing it depends on
changed, it is up to date and the tests do not run again. That is what you
want locally, and what a restored cache gives you in CI too. When the job
should run the tests every time, say so:

- `wire -B test` builds as usual but runs the `test` recipe regardless
  (its needs still come from the cache);
- or mark the recipe `always = true` in `wire.toml`, if it should never be
  cached anywhere.

## Release builds

The same job can build release artifacts for several targets, using a
`[profile.release]` and recipes with a `target` (see
[Cross builds](/docs/tools/wire/running#cross-builds)):

```yaml
      - name: Link kits
        run: |
          spool target add x86_64-unknown-linux-musl
          spool target add x86_64-pc-windows-gnu
          spool target add aarch64-apple-darwin

      - name: Release build
        run: wire --strict -p release release

      - uses: actions/upload-artifact@v4
        with:
          name: binaries
          path: target/*/*
```

All three build on one Linux runner; no Windows or macOS runner is needed
to produce those executables.
