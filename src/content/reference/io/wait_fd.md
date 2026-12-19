---
slug: "io/wait_fd"
title: "wait_fd"
description: "Waits until the OS descriptor fd has input: wait_readable for a descriptor the program holds as a number, such as one it opened through extern \"c\" (an inotify or kqueue descriptor, a pipe). On Windows fd is a socket; wait on other handles with wait_handle."
module: "io"
kind: "fn"
name: "wait_fd"
signature: "fn wait_fd(int fd, int timeout_ms) -> Result<unit, IoError>"
import: "use io::{wait_fd};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/io.coil#L590"
order: 17
---

Waits until the OS descriptor `fd` has input: [`wait_readable`](/docs/reference/io/wait_readable) for a descriptor the program holds as a number, such as one it opened through `extern "c"` (an inotify or kqueue descriptor, a pipe). On Windows `fd` is a socket; wait on other handles with [`wait_handle`](/docs/reference/io/wait_handle).

Returns at once when input is already there. Inside a task only that
task waits while the others run; elsewhere the program waits, and a
[`signal`](/docs/reference/signal) stop ends the wait. Returns `Err(IoError::TimedOut)` after
`timeout_ms` milliseconds (a negative `timeout_ms` waits without a
limit) and `Err(IoError::InvalidInput)` for a negative descriptor.

## Parameters

| Name | Type |
|------|------|
| `fd` | `int` |
| `timeout_ms` | `int` |

## Returns

`Result<unit, IoError>`

## Examples

```coil
use io::{wait_fd, IoError};
use io::net::tcp::{connect, listen, local_addr};
use io::sync::{accept_wait, write_all};
use string::{to_bytes};
use tests::assert;
fn run() -> Result<bool, IoError> {
    let listener = listen("127.0.0.1", 0)?;
    let (_, port) = local_addr(listener)?;
    let client = connect("127.0.0.1", port)?;
    let server = accept_wait(listener)?;
    let fd = server.fd()?;
    let idle = match wait_fd(fd, 0) {
        Result::Err(IoError::TimedOut) => true,
        default => false,
    };
    write_all(client, to_bytes("ping"))?;
    wait_fd(fd, 5000)?;
    return Result::Ok(idle);
}

fn main() {
    assert!(run() == Result::Ok(true));
}
```

## See also

- [`io::wait_readable`](/docs/reference/io/wait_readable)
- [`io::wait_handle`](/docs/reference/io/wait_handle)
- [`signal`](/docs/reference/signal)
- [`stdin`](/docs/reference/io/stdin): Returns a new stream on the process's standard input.
- [`stdout`](/docs/reference/io/stdout): Returns a new stream on the process's standard output.
- [`stderr`](/docs/reference/io/stderr): Returns a new stream on the process's standard error.
- [`capture_begin`](/docs/reference/io/capture_begin): Starts keeping this thread's stdout and stderr writes in memory instead of writing them, until the matching `capture_end()`.
- [`capture_end`](/docs/reference/io/capture_end): Ends the innermost `capture_begin()` and returns what it kept, as `(stdout, stderr)`.
