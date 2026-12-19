---
slug: "stdlib/io/watch/Change"
package: "stdlib"
title: "Change"
description: "What happened at an [Event]'s path."
module: "io::watch"
kind: "enum"
name: "Change"
signature: "enum Change"
import: "use io::watch::{Change};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/859519b750b0a81ce538e3a88aac4e2e55cda7bd/src/io/watch.coil#L25"
order: 0
---

What happened at an [[`Event`](/packages/stdlib/reference/io/watch/Event)]'s path.

## Variants

### `Created` {#variant-created}

A file or directory appeared (created, or moved in from outside).

### `Modified` {#variant-modified}

Its contents or attributes changed.

### `Removed` {#variant-removed}

It was deleted.

### `Renamed` {#variant-renamed}

It was renamed or moved; both the old and the new path get one.

### `Rescan` {#variant-rescan}

The system dropped events (its queue overflowed, or the watched
directory itself moved): look at everything under [`path`](/packages/stdlib/reference/path) again.

## See also

- [`io::watch::Event`](/packages/stdlib/reference/io/watch/Event)
- [`path`](/packages/stdlib/reference/path)
