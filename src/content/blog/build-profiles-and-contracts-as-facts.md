---
title: Profiles instead of optimization levels
description: coil builds with a dev, release or size profile instead of -O levels, and a contract the compiler checks now removes the checks it covers.
date: 2026-12-25
---

# Profiles instead of optimization levels

Every Coil build used to pick an optimization level, `-O0` to `-O3`, `-Os`
or `-Og`. Almost nobody needs an unoptimized build: the debugger has its own
mode, and everything else wants the optimizer. What does differ between a
build you are working on and one you ship is how much it checks and how much
a panic can tell you. So coil now has three
[build profiles](/docs/language/cli#build-profiles) instead:

| Profile | Contracts | Debug info | Default for |
|---------|-----------|------------|-------------|
| `dev` | all | full | `coil run`, `coil test` |
| `release` | `requires` | names and lines | `coil package` |
| `size` | `requires` | names and lines | smaller code |

All three run every optimization. `--release` is short for
`--profile release`, as in Cargo and Zig, and `--contracts` and `-g` still
change one part of a profile. The levels are still there for the compiler's
own CI, behind a flag the help no longer shows.

A project can name its own profiles in `coil.toml`, and spool turns them
into coil flags:

```toml
[profile.bench]
inherits = "release"
contracts = "all"
```

`spool build --profile bench` then builds a release with every clause
checked, and wire's `coil.*` steps take a `profile` key that does the same.

## Why release keeps `requires`

We measured checking every clause against checking only `requires`. On the
realistic suite the difference is under 0.1%. On stdlib code that carries
many clauses it is real: 24% on a TreeMap workload, 19% on a deque, 8% on
text helpers. `requires` alone costs the same as checking nothing, and it
is the clause that guards a library from what its callers pass. So `dev`
checks everything and `release` keeps `requires`.

## Contracts as facts

The compiler never trusts a clause it does not check. A clause it does
check is a fact, and that fact now reaches further:

```coil
fn halve(int n) -> int
    requires n >= 1
{
    if n < 1 {
        return -1;
    }
    return n / 2;
}
```

The `requires` is a branch that panics when `n < 1`, so past it the body's
own `if n < 1` can never be taken. A new pass carries what each branch
proves into the code it guards, and the second test and its arm are gone.
The same goes for a caller's test of what a callee `ensures`: after
`let p = pos(x);`, where `pos` ends in `ensures result > 0`, `if p <= 0`
goes, whether `pos` is inlined or not. On the benchmarks the pass changes,
it saves up to 8% of the instructions.

Since such a test is dead whether or not the clause is checked, the
compiler also says so, with a new warning (E0157) that names the clause.
Either the test or the clause is in the wrong place.
