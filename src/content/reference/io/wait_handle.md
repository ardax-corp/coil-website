---
slug: "io/wait_handle"
title: "wait_handle"
description: "Waits until the Windows waitable HANDLE handle is signalled (an event, the event of an overlapped ReadDirectoryChangesW, a change notification), as wait_fd waits for a descriptor. On Unix handle is a descriptor and this is wait_fd."
module: "io"
kind: "fn"
name: "wait_handle"
signature: "fn wait_handle(int handle, int timeout_ms) -> Result<unit, IoError>"
import: "use io::{wait_handle};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/io.coil#L612"
order: 18
---

Waits until the Windows waitable `HANDLE` `handle` is signalled (an event, the event of an overlapped `ReadDirectoryChangesW`, a change notification), as [`wait_fd`](/docs/reference/io/wait_fd) waits for a descriptor. On Unix `handle` is a descriptor and this is [`wait_fd`](/docs/reference/io/wait_fd).

Returns `Err(IoError::TimedOut)` after `timeout_ms` milliseconds (a
negative `timeout_ms` waits without a limit).

## Parameters

| Name | Type |
|------|------|
| `handle` | `int` |
| `timeout_ms` | `int` |

## Returns

`Result<unit, IoError>`

## Examples

```coil
use io::{wait_handle, IoError};
use tests::assert;
// Nothing is waitable at handle -5 on Windows or Unix.
let refused = match wait_handle(-5, 0) {
    Result::Err(_) => true,
    Result::Ok(_) => false,
};
assert!(refused);
```

## See also

- [`io::wait_fd`](/docs/reference/io/wait_fd)
- [`stdin`](/docs/reference/io/stdin): Returns a new stream on the process's standard input.
- [`stdout`](/docs/reference/io/stdout): Returns a new stream on the process's standard output.
- [`stderr`](/docs/reference/io/stderr): Returns a new stream on the process's standard error.
- [`capture_begin`](/docs/reference/io/capture_begin): Starts keeping this thread's stdout and stderr writes in memory instead of writing them, until the matching `capture_end()`.
- [`capture_end`](/docs/reference/io/capture_end): Ends the innermost `capture_begin()` and returns what it kept, as `(stdout, stderr)`.
- [`open`](/docs/reference/io/open): Opens the file at `path` with `mode` and returns a stream on it.
- [`close`](/docs/reference/io/fn.close): Closes `s`.
