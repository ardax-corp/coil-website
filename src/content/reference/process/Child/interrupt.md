---
slug: "process/Child/interrupt"
title: "Child::interrupt"
description: "Interrupts the child as Ctrl+C would: SIGINT on Unix; on Windows a Ctrl+Break event, which reaches only a child started with Command::process_group(true)."
module: "process"
kind: "method"
name: "interrupt"
parent: "Child"
signature: "pub fn interrupt() -> Result<unit, ProcessError>"
import: "use process::{Child};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/process.coil#L405"
order: 9
---

Interrupts the child as Ctrl+C would: `SIGINT` on Unix; on Windows a Ctrl+Break event, which reaches only a child started with `Command::process_group(true)`.

Called on a `Child` value as `value.interrupt(…)`.

## Returns

`Result<unit, ProcessError>`

## Errors

`Err(ProcessError::Io(IoError::InvalidInput))` for a child that was
already waited for, and on Windows for a child in this program's own
console process group.

## See also

- [`Child`](/docs/reference/process/Child): A started child process.
- [`Child::pid`](/docs/reference/process/Child/pid): The child's OS process id.
- [`Child::stdin`](/docs/reference/process/Child/stdin): The write end of the child's standard input, when the command set it to `Stdio::Pipe`; `None` otherwise and after the first call.
- [`Child::stdout`](/docs/reference/process/Child/stdout): The read end of the child's standard output, when the command set it to `Stdio::Pipe`; `None` otherwise and after the first call.
- [`Child::stderr`](/docs/reference/process/Child/stderr): The read end of the child's standard error, when the command set it to `Stdio::Pipe`; `None` otherwise and after the first call.
- [`Child::wait`](/docs/reference/process/Child/wait): Waits for the child to end and returns its exit code (`128 + signal` on POSIX when a signal ended it).
- [`Child::try_wait`](/docs/reference/process/Child/try_wait): The exit code if the child has ended, `None` if it is still running.
- [`Child::output`](/docs/reference/process/Child/output): Reads the output and error pipes not yet taken to the end, then waits.
