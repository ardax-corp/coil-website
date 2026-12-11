---
slug: "process/Child/terminate"
title: "Child::terminate"
description: "Asks the child to end: SIGTERM on Unix, which it may handle to clean up first; on Windows it ends at once, as kill."
module: "process"
kind: "method"
name: "terminate"
parent: "Child"
signature: "pub fn terminate() -> Result<unit, ProcessError>"
import: "use process::{Child};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/9b3e6afee4e9d2b47b7ffc2bf8db5d105b967abe/compiler/src/prelude/process.coil#L393"
order: 8
---

Asks the child to end: `SIGTERM` on Unix, which it may handle to clean up first; on Windows it ends at once, as [`kill`](/docs/reference/process/Child/kill).

Called on a `Child` value as `value.terminate(…)`.

## Returns

`Result<unit, ProcessError>`

## Errors

`Err(ProcessError::Io(IoError::InvalidInput))` for a child that was
already waited for.

## See also

- [`Child::kill`](/docs/reference/process/Child/kill)
- [`Child`](/docs/reference/process/Child): A started child process.
- [`Child::pid`](/docs/reference/process/Child/pid): The child's OS process id.
- [`Child::stdin`](/docs/reference/process/Child/stdin): The write end of the child's standard input, when the command set it to `Stdio::Pipe`; `None` otherwise and after the first call.
- [`Child::stdout`](/docs/reference/process/Child/stdout): The read end of the child's standard output, when the command set it to `Stdio::Pipe`; `None` otherwise and after the first call.
- [`Child::stderr`](/docs/reference/process/Child/stderr): The read end of the child's standard error, when the command set it to `Stdio::Pipe`; `None` otherwise and after the first call.
- [`Child::wait`](/docs/reference/process/Child/wait): Waits for the child to end and returns its exit code (`128 + signal` on POSIX when a signal ended it).
- [`Child::try_wait`](/docs/reference/process/Child/try_wait): The exit code if the child has ended, `None` if it is still running.
