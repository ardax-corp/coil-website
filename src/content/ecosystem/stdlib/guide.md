---
title: "coil-stdlib docs"
description: "Userland .coil library for Coil. Language builtins and virtual modules stay in the Coil API reference."
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/docs/README.md"
---
# coil-stdlib docs

Userland `.coil` library for [Coil](https://github.com/ardax-corp/coil-lang).
Language builtins and virtual modules stay in the
[Coil API reference](/docs/reference).

| Page | Contents |
|------|----------|
| [Consume](/packages/stdlib/consume) | `spool` / path / language-repo submodule |
| [Modules](/packages/stdlib/modules) | Catalog of `use` paths |
| [IO adapters](/packages/stdlib/io) | `io::sync` and `io::file` |
| [JSON](/packages/stdlib/codec) | [coil-json](https://github.com/ardax-corp/coil-json) — not in-tree `codec::json` |

HTTP is [coil-http](https://github.com/ardax-corp/coil-http) — install via spool.
JSON is [coil-json](https://github.com/ardax-corp/coil-json) — `spool add json --git … --rev …` or a sibling `--root`; see [JSON](/packages/stdlib/codec).

Language tutorials that *use* these modules (virtual `io` + adapters):
[IO streams](/docs/manual/tutorial/10-io-streams).
