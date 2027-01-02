---
slug: "stdlib/io/watch/Watcher/new"
package: "stdlib"
title: "Watcher::new"
description: "A watcher with nothing added yet."
module: "io::watch"
kind: "static method"
name: "new"
parent: "Watcher"
signature: "pub static fn new() -> Result<Watcher, IoError>"
import: "use io::watch::{Watcher};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/io/watch.coil#L114"
order: 0
---

A watcher with nothing added yet.

## Returns

`Result<Watcher, IoError>`

## Errors

[`io::IoError::TooManyOpenFiles`](/docs/reference/io/IoError#variant-toomanyopenfiles) or [`io::IoError::Other`](/docs/reference/io/IoError#variant-other) when the system
gives no watch (its limit is reached, or on wasm).

## See also

- [`io::IoError`](/docs/reference/io/IoError)
- [`Watcher`](/packages/stdlib/reference/io/watch/Watcher): Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows).
- [`Watcher::add`](/packages/stdlib/reference/io/watch/Watcher/add): Watches the directory at `path`, and with `recursive` every directory under it, including ones created later.
- [`Watcher::roots`](/packages/stdlib/reference/io/watch/Watcher/roots): The directories added so far, absolute and with links resolved.
- [`Watcher::next`](/packages/stdlib/reference/io/watch/Watcher/next): Returns the events that are ready, waiting up to `timeout_ms` for the first one: `0` does not wait, and a negative timeout waits for ever.
- [`Watcher::next_batch`](/packages/stdlib/reference/io/watch/Watcher/next_batch): Waits for a change, then keeps reading until nothing new has arrived for `quiet_ms` milliseconds, and returns all of it with repeats of the same path and change dropped.
- [`Watcher::close`](/packages/stdlib/reference/io/watch/Watcher/close): Stops watching and frees what the system holds for it.
