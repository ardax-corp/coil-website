---
slug: "stdlib/io/watch/Watcher/next_batch"
package: "stdlib"
title: "Watcher::next_batch"
description: "Waits for a change, then keeps reading until nothing new has arrived for quiet_ms milliseconds, and returns all of it with repeats of the same path and change dropped. One editor save, or a git checkout, comes back as one list."
module: "io::watch"
kind: "method"
name: "next_batch"
parent: "Watcher"
signature: "pub fn next_batch(int quiet_ms) -> Result<Vec<Event>, IoError>"
import: "use io::watch::{Watcher};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/0181c4aae53defaa0413aa197f5f6ce87e059b40/src/io/watch.coil#L195"
order: 4
---

Waits for a change, then keeps reading until nothing new has arrived for `quiet_ms` milliseconds, and returns all of it with repeats of the same path and change dropped. One editor save, or a `git checkout`, comes back as one list.

Called on a `Watcher` value as `value.next_batch(…)`.

## Parameters

| Name | Type |
|------|------|
| `quiet_ms` | `int` |

## Returns

`Result<Vec<Event>, IoError>`

## Errors

As [[`Watcher::next`](/packages/stdlib/reference/io/watch/Watcher/next)].

## See also

- [`Watcher::next`](/packages/stdlib/reference/io/watch/Watcher/next)
- [`Watcher`](/packages/stdlib/reference/io/watch/Watcher): Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows).
- [`Watcher::new`](/packages/stdlib/reference/io/watch/Watcher/new): A watcher with nothing added yet.
- [`Watcher::add`](/packages/stdlib/reference/io/watch/Watcher/add): Watches the directory at `path`, and with `recursive` every directory under it, including ones created later.
- [`Watcher::roots`](/packages/stdlib/reference/io/watch/Watcher/roots): The directories added so far, absolute and with links resolved.
- [`Watcher::close`](/packages/stdlib/reference/io/watch/Watcher/close): Stops watching and frees what the system holds for it.
