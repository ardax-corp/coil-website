---
slug: "stdlib/io/watch/Watcher/roots"
package: "stdlib"
title: "Watcher::roots"
description: "The directories added so far, absolute and with links resolved."
module: "io::watch"
kind: "method"
name: "roots"
parent: "Watcher"
signature: "pub fn roots() -> Vec<string>"
import: "use io::watch::{Watcher};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/859519b750b0a81ce538e3a88aac4e2e55cda7bd/src/io/watch.coil#L162"
order: 2
---

The directories added so far, absolute and with links resolved.

Called on a `Watcher` value as `value.roots(…)`.

## Returns

`Vec<string>`

## See also

- [`Watcher`](/packages/stdlib/reference/io/watch/Watcher): Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows).
- [`Watcher::new`](/packages/stdlib/reference/io/watch/Watcher/new): A watcher with nothing added yet.
- [`Watcher::add`](/packages/stdlib/reference/io/watch/Watcher/add): Watches the directory at `path`, and with `recursive` every directory under it, including ones created later.
- [`Watcher::next`](/packages/stdlib/reference/io/watch/Watcher/next): Returns the events that are ready, waiting up to `timeout_ms` for the first one: `0` does not wait, and a negative timeout waits for ever.
- [`Watcher::next_batch`](/packages/stdlib/reference/io/watch/Watcher/next_batch): Waits for a change, then keeps reading until nothing new has arrived for `quiet_ms` milliseconds, and returns all of it with repeats of the same path and change dropped.
- [`Watcher::close`](/packages/stdlib/reference/io/watch/Watcher/close): Stops watching and frees what the system holds for it.
