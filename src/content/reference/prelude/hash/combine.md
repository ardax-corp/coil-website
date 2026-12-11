---
slug: "prelude/hash/combine"
title: "combine"
description: "The running hash acc with the next part's hash h mixed in, under the process's hash seed: how tuples, records, arrays, derived Hash impls and Option / Result combine their parts' hashes. A hand-written Hash impl can use it the same way, starting from its first part's hash."
module: "prelude::hash"
kind: "fn"
name: "combine"
signature: "fn combine(int acc, int h) -> int"
origin: "builtin"
auto: true
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/builtin_docs/prelude/hash.coil#L14"
order: 0
---

The running hash `acc` with the next part's hash `h` mixed in, under the process's hash seed: how tuples, records, arrays, derived `Hash` impls and [`Option`](/docs/reference/prelude/Option) / [`Result`](/docs/reference/prelude/Result) combine their parts' hashes. A hand-written `Hash` impl can use it the same way, starting from its first part's hash.

The result is in `0..2^53`. The seed is drawn once per run (set `COIL_HASH_SEED` to a decimal or `0x` hex number to repeat one), so the value differs from run to run and is never computed at compile time.

## Parameters

| Name | Type |
|------|------|
| `acc` | `int` |
| `h` | `int` |

## Returns

`int`

## Examples

```text
use prelude::hash::combine;

let h = combine(combine(name.hash(), x.hash()), y.hash());
```

## See also

- [`Option`](/docs/reference/prelude/Option)
- [`Result`](/docs/reference/prelude/Result)
