---
slug: "stdlib/io/watch/Watcher/next"
package: "stdlib"
title: "Watcher::next"
description: "Returns the events that are ready, waiting up to timeout_ms for the first one: 0 does not wait, and a negative timeout waits for ever. An empty list when the time ran out."
module: "io::watch"
kind: "method"
name: "next"
parent: "Watcher"
signature: "pub fn next(int timeout_ms) -> Result<Vec<Event>, IoError>"
import: "use io::watch::{Watcher};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/0181c4aae53defaa0413aa197f5f6ce87e059b40/src/io/watch.coil#L173"
order: 3
---

Returns the events that are ready, waiting up to `timeout_ms` for the first one: `0` does not wait, and a negative timeout waits for ever. An empty list when the time ran out.

Called on a `Watcher` value as `value.next(…)`.

## Parameters

| Name | Type |
|------|------|
| `timeout_ms` | `int` |

## Returns

`Result<Vec<Event>, IoError>`

## Errors

[`io::IoError::AlreadyClosed`](/docs/reference/io/IoError#variant-alreadyclosed) after [`close`](/packages/stdlib/reference/io/watch/Watcher/close), or the error of the read.

## See also

- [`io::IoError`](/docs/reference/io/IoError)
- [`Watcher::close`](/packages/stdlib/reference/io/watch/Watcher/close)
- [`Watcher`](/packages/stdlib/reference/io/watch/Watcher): Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows).
- [`Watcher::new`](/packages/stdlib/reference/io/watch/Watcher/new): A watcher with nothing added yet.
- [`Watcher::add`](/packages/stdlib/reference/io/watch/Watcher/add): Watches the directory at `path`, and with `recursive` every directory under it, including ones created later.
- [`Watcher::roots`](/packages/stdlib/reference/io/watch/Watcher/roots): The directories added so far, absolute and with links resolved.
- [`Watcher::next_batch`](/packages/stdlib/reference/io/watch/Watcher/next_batch): Waits for a change, then keeps reading until nothing new has arrived for `quiet_ms` milliseconds, and returns all of it with repeats of the same path and change dropped.
