---
slug: "stdlib/io/watch/Watcher/close"
package: "stdlib"
title: "Watcher::close"
description: "Stops watching and frees what the system holds for it. Further calls give IoError::AlreadyClosed; a second close does nothing."
module: "io::watch"
kind: "method"
name: "close"
parent: "Watcher"
signature: "pub fn close()"
import: "use io::watch::{Watcher};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/859519b750b0a81ce538e3a88aac4e2e55cda7bd/src/io/watch.coil#L215"
order: 5
---

Stops watching and frees what the system holds for it. Further calls give `IoError::AlreadyClosed`; a second `close` does nothing.

Called on a `Watcher` value as `value.close(…)`.

## See also

- [`Watcher`](/packages/stdlib/reference/io/watch/Watcher): Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows).
- [`Watcher::new`](/packages/stdlib/reference/io/watch/Watcher/new): A watcher with nothing added yet.
- [`Watcher::add`](/packages/stdlib/reference/io/watch/Watcher/add): Watches the directory at `path`, and with `recursive` every directory under it, including ones created later.
- [`Watcher::roots`](/packages/stdlib/reference/io/watch/Watcher/roots): The directories added so far, absolute and with links resolved.
- [`Watcher::next`](/packages/stdlib/reference/io/watch/Watcher/next): Returns the events that are ready, waiting up to `timeout_ms` for the first one: `0` does not wait, and a negative timeout waits for ever.
- [`Watcher::next_batch`](/packages/stdlib/reference/io/watch/Watcher/next_batch): Waits for a change, then keeps reading until nothing new has arrived for `quiet_ms` milliseconds, and returns all of it with repeats of the same path and change dropped.
