---
slug: "process/Child/signal"
title: "Child::signal"
description: "Sends POSIX signal sig (15 is SIGTERM, 2 SIGINT) to the child. On Windows only 15 and 9 (end it, as kill) and 2 and 3 (Ctrl+Break, as interrupt) are known."
module: "process"
kind: "method"
name: "signal"
parent: "Child"
signature: "pub fn signal(int sig) -> Result<unit, ProcessError>"
import: "use process::{Child};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/process.coil#L417"
order: 10
---

Sends POSIX signal `sig` (15 is `SIGTERM`, 2 `SIGINT`) to the child. On Windows only 15 and 9 (end it, as [`kill`](/docs/reference/process/Child/kill)) and 2 and 3 (Ctrl+Break, as [`interrupt`](/docs/reference/process/Child/interrupt)) are known.

Called on a `Child` value as `value.signal(…)`.

## Parameters

| Name | Type |
|------|------|
| `sig` | `int` |

## Returns

`Result<unit, ProcessError>`

## Errors

`Err(ProcessError::Io(IoError::InvalidInput))` for a child that was
already waited for and for an unknown signal.

## See also

- [`Child::kill`](/docs/reference/process/Child/kill)
- [`Child::interrupt`](/docs/reference/process/Child/interrupt)
- [`Child`](/docs/reference/process/Child): A started child process.
- [`Child::pid`](/docs/reference/process/Child/pid): The child's OS process id.
- [`Child::stdin`](/docs/reference/process/Child/stdin): The write end of the child's standard input, when the command set it to `Stdio::Pipe`; `None` otherwise and after the first call.
- [`Child::stdout`](/docs/reference/process/Child/stdout): The read end of the child's standard output, when the command set it to `Stdio::Pipe`; `None` otherwise and after the first call.
- [`Child::stderr`](/docs/reference/process/Child/stderr): The read end of the child's standard error, when the command set it to `Stdio::Pipe`; `None` otherwise and after the first call.
- [`Child::wait`](/docs/reference/process/Child/wait): Waits for the child to end and returns its exit code (`128 + signal` on POSIX when a signal ended it).
