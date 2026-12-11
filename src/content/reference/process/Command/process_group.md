---
slug: "process/Command/process_group"
title: "Command::process_group"
description: "Starts the child in a process group of its own (Unix), or a console process group of its own (Windows). A Ctrl+C in the terminal then reaches only this program, which decides what the child gets: Child::interrupt, Child::terminate, or nothing."
module: "process"
kind: "method"
name: "process_group"
parent: "Command"
signature: "pub fn process_group(bool own)"
import: "use process::{Command};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/process.coil#L215"
order: 10
---

Starts the child in a process group of its own (Unix), or a console process group of its own (Windows). A Ctrl+C in the terminal then reaches only this program, which decides what the child gets: [`Child::interrupt`](/docs/reference/process/Child/interrupt), [`Child::terminate`](/docs/reference/process/Child/terminate), or nothing.

Called on a `Command` value as `value.process_group(…)`.

## Parameters

| Name | Type |
|------|------|
| `own` | `bool` |

## See also

- [`Child::interrupt`](/docs/reference/process/Child/interrupt)
- [`Child::terminate`](/docs/reference/process/Child/terminate)
- [`Command`](/docs/reference/process/Command): A program to run: its arguments, environment, working directory and standard streams.
- [`Command::new`](/docs/reference/process/Command/new): A command that runs `program`, found on `PATH` unless it contains a path separator.
- [`Command::arg`](/docs/reference/process/Command/arg): Adds one argument.
- [`Command::args`](/docs/reference/process/Command/args): Adds each of `values` as an argument.
- [`Command::env`](/docs/reference/process/Command/env): Sets environment variable `key` to `value` in the child.
- [`Command::env_remove`](/docs/reference/process/Command/env_remove): Removes environment variable `key` from the child's environment.
