---
slug: "stdlib/io/watch/index"
package: "stdlib"
title: "io::watch"
description: "The io::watch module."
module: "io::watch"
kind: "module"
name: "io::watch"
origin: "stdlib"
auto: false
order: 21
---

Part of [coil-stdlib](/packages/stdlib), not the compiler. spool projects declare it as their `stdlib` dependency (`spool new` adds it); with plain `coil`, pass `--root` with the `src` of a coil-stdlib checkout.

Import what you use (`use path::*` is not allowed):

```coil
use io::watch::{Change, Event};
```

## Types

| Name | Description |
|------|-------------|
| [`Change`](/packages/stdlib/reference/io/watch/Change) | What happened at an [[`Event`](/packages/stdlib/reference/io/watch/Event)]'s path. |
| [`Event`](/packages/stdlib/reference/io/watch/Event) | One change: an absolute path and what happened there. |
| [`Watcher`](/packages/stdlib/reference/io/watch/Watcher) | Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows). |
