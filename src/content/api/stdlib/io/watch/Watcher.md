---
slug: "stdlib/io/watch/Watcher"
package: "stdlib"
title: "Watcher"
description: "Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows)."
module: "io::watch"
kind: "class"
name: "Watcher"
signature: "shared class Watcher"
import: "use io::watch::{Watcher};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/859519b750b0a81ce538e3a88aac4e2e55cda7bd/src/io/watch.coil#L79"
order: 2
---

Watches directories for changes, with the operating system's own notification API (inotify on Linux, FSEvents on macOS, ReadDirectoryChangesW on Windows).

[`add`](/packages/stdlib/reference/io/watch/Watcher/add) a directory, then take events with [`next`](/packages/stdlib/reference/io/watch/Watcher/next) (one wait) or
[`next_batch`](/packages/stdlib/reference/io/watch/Watcher/next_batch) (a burst of changes, such as an editor's save, as one
list). Inside a task a wait parks the task; outside one it blocks the
thread and stops on Ctrl+C. Needs `--allow-libc` and `--allow-read`.
On wasm [`Watcher::new`](/packages/stdlib/reference/io/watch/Watcher/new) gives `Err(IoError::Other)`: watch by polling
there.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/packages/stdlib/reference/io/watch/Watcher/new) | A watcher with nothing added yet. |

## Methods

| Name | Description |
|------|-------------|
| [`add`](/packages/stdlib/reference/io/watch/Watcher/add) | Watches the directory at `path`, and with `recursive` every directory under it, including ones created later. |
| [`roots`](/packages/stdlib/reference/io/watch/Watcher/roots) | The directories added so far, absolute and with links resolved. |
| [`next`](/packages/stdlib/reference/io/watch/Watcher/next) | Returns the events that are ready, waiting up to `timeout_ms` for the first one: `0` does not wait, and a negative timeout waits for ever. |
| [`next_batch`](/packages/stdlib/reference/io/watch/Watcher/next_batch) | Waits for a change, then keeps reading until nothing new has arrived for `quiet_ms` milliseconds, and returns all of it with repeats of the same path and change dropped. |
| [`close`](/packages/stdlib/reference/io/watch/Watcher/close) | Stops watching and frees what the system holds for it. |

## Examples

```coil
use io::watch::{Watcher, Change};
use io::sync::{println};

let w = match Watcher::new() {
    Result::Ok(w) => w,
    Result::Err(_) => panic "no watcher",
};
let _ = w.add("src", true);
let events = match w.next_batch(100) {
    Result::Ok(v) => v,
    Result::Err(_) => Vec::new(),
};
for e in events {
    let _ = println(e.path);
}
w.close();
```

## See also

- [`Watcher::add`](/packages/stdlib/reference/io/watch/Watcher/add)
- [`Watcher::next`](/packages/stdlib/reference/io/watch/Watcher/next)
- [`Watcher::next_batch`](/packages/stdlib/reference/io/watch/Watcher/next_batch)
- [`Watcher::new`](/packages/stdlib/reference/io/watch/Watcher/new)
- [`Event`](/packages/stdlib/reference/io/watch/Event): One change: an absolute path and what happened there.
