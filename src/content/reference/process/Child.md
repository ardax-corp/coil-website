---
slug: "process/Child"
title: "Child"
description: "A started child process."
module: "process"
kind: "class"
name: "Child"
signature: "class Child"
import: "use process::{Child};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/process.coil#L70"
order: 3
---

A started child process.

Dropping a `Child` does not stop the process; call [`kill`](/docs/reference/process/Child/kill) or [`wait`](/docs/reference/process/Child/wait). A
dropped child that is still running is waited for in the background,
so it does not linger as a zombie once it ends.

## Methods

| Name | Description |
|------|-------------|
| [`pid`](/docs/reference/process/Child/pid) | The child's OS process id. |
| [`stdin`](/docs/reference/process/Child/stdin) | The write end of the child's standard input, when the command set it to [`Stdio::Pipe`](/docs/reference/process/Stdio#variant-pipe); `None` otherwise and after the first call. |
| [`stdout`](/docs/reference/process/Child/stdout) | The read end of the child's standard output, when the command set it to [`Stdio::Pipe`](/docs/reference/process/Stdio#variant-pipe); `None` otherwise and after the first call. |
| [`stderr`](/docs/reference/process/Child/stderr) | The read end of the child's standard error, when the command set it to [`Stdio::Pipe`](/docs/reference/process/Stdio#variant-pipe); `None` otherwise and after the first call. |
| [`wait`](/docs/reference/process/Child/wait) | Waits for the child to end and returns its exit code (`128 + signal` on POSIX when a signal ended it). |
| [`try_wait`](/docs/reference/process/Child/try_wait) | The exit code if the child has ended, `None` if it is still running. |
| [`output`](/docs/reference/process/Child/output) | Reads the output and error pipes not yet taken to the end, then waits. |
| [`kill`](/docs/reference/process/Child/kill) | Ends the child at once (`SIGKILL`; `TerminateProcess` on Windows). |
| [`terminate`](/docs/reference/process/Child/terminate) | Asks the child to end: `SIGTERM` on Unix, which it may handle to clean up first; on Windows it ends at once, as [`kill`](/docs/reference/process/Child/kill). |
| [`interrupt`](/docs/reference/process/Child/interrupt) | Interrupts the child as Ctrl+C would: `SIGINT` on Unix; on Windows a Ctrl+Break event, which reaches only a child started with `Command::process_group(true)`. |
| [`signal`](/docs/reference/process/Child/signal) | Sends POSIX signal `sig` (15 is `SIGTERM`, 2 `SIGINT`) to the child. |

## See also

- [`Child::kill`](/docs/reference/process/Child/kill)
- [`Child::wait`](/docs/reference/process/Child/wait)
- [`Command`](/docs/reference/process/Command): A program to run: its arguments, environment, working directory and standard streams.
- [`Output`](/docs/reference/process/Output): What `output` collected: the exit code and everything the child wrote.
