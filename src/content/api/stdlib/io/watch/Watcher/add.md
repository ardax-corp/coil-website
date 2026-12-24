---
slug: "stdlib/io/watch/Watcher/add"
package: "stdlib"
title: "Watcher::add"
description: "Watches the directory at path, and with recursive every directory under it, including ones created later."
module: "io::watch"
kind: "method"
name: "add"
parent: "Watcher"
signature: "pub fn add(string path, bool recursive) -> Result<unit, IoError>"
import: "use io::watch::{Watcher};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/0181c4aae53defaa0413aa197f5f6ce87e059b40/src/io/watch.coil#L146"
order: 1
---

Watches the directory at `path`, and with `recursive` every directory under it, including ones created later.

Called on a `Watcher` value as `value.add(…)`.

## Parameters

| Name | Type |
|------|------|
| `path` | `string` |
| `recursive` | `bool` |

## Returns

`Result<unit, IoError>`

## Errors

[`io::IoError::NotFound`](/docs/reference/io/IoError#variant-notfound) when `path` does not exist,
[`io::IoError::NotADirectory`](/docs/reference/io/IoError#variant-notadirectory) when it is not a directory,
[`io::IoError::AlreadyClosed`](/docs/reference/io/IoError#variant-alreadyclosed) after [`close`](/packages/stdlib/reference/io/watch/Watcher/close), and [`io::IoError::Other`](/docs/reference/io/IoError#variant-other) when
the system refuses the watch (on Linux, past
`fs.inotify.max_user_watches`).

## See also

- [`io::IoError`](/docs/reference/io/IoError)
- [`Watcher::close`](/packages/stdlib/reference/io/watch/Watcher/close)
- [`Watcher`](/packages/stdlib/reference/io/watch/Watcher): Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows).
- [`Watcher::new`](/packages/stdlib/reference/io/watch/Watcher/new): A watcher with nothing added yet.
- [`Watcher::roots`](/packages/stdlib/reference/io/watch/Watcher/roots): The directories added so far, absolute and with links resolved.
- [`Watcher::next`](/packages/stdlib/reference/io/watch/Watcher/next): Returns the events that are ready, waiting up to `timeout_ms` for the first one: `0` does not wait, and a negative timeout waits for ever.
- [`Watcher::next_batch`](/packages/stdlib/reference/io/watch/Watcher/next_batch): Waits for a change, then keeps reading until nothing new has arrived for `quiet_ms` milliseconds, and returns all of it with repeats of the same path and change dropped.
