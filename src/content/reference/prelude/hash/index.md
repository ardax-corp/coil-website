---
slug: "prelude/hash/index"
title: "prelude::hash"
description: "The prelude::hash module."
module: "prelude::hash"
kind: "module"
name: "prelude::hash"
origin: "builtin"
auto: true
order: 5
---

Built into the compiler.

## Functions

| Name | Description |
|------|-------------|
| [`combine`](/docs/reference/prelude/hash/combine) | The running hash `acc` with the next part's hash `h` mixed in, under the process's hash seed: how tuples, records, arrays, derived `Hash` impls and [`Option`](/docs/reference/prelude/Option) / [`Result`](/docs/reference/prelude/Result) combine their parts' hashes. |
