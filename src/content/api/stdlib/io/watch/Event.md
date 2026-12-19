---
slug: "stdlib/io/watch/Event"
package: "stdlib"
title: "Event"
description: "One change: an absolute path and what happened there."
module: "io::watch"
kind: "class"
name: "Event"
signature: "class Event"
import: "use io::watch::{Event};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/859519b750b0a81ce538e3a88aac4e2e55cda7bd/src/io/watch.coil#L43"
order: 1
---

One change: an absolute path and what happened there.

Paths start from the directory given to [[`Watcher::add`](/packages/stdlib/reference/io/watch/Watcher/add)], with
symbolic links in it resolved (`/tmp` is `/private/tmp` on macOS).

## Fields

| Field | Type | Description |
|-------|------|-------------|
| `path` | `string` |  |
| `change` | `Change` |  |

## See also

- [`Watcher::add`](/packages/stdlib/reference/io/watch/Watcher/add)
- [`Watcher`](/packages/stdlib/reference/io/watch/Watcher): Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows).
