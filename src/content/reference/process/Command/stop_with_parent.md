---
slug: "process/Command/stop_with_parent"
title: "Command::stop_with_parent"
description: "Ends the child (as Child::terminate does) when this program ends: when main returns, when the program exits, and when a signal handler stops it. A program killed outright (SIGKILL, a crash) cannot end its children."
module: "process"
kind: "method"
name: "stop_with_parent"
parent: "Command"
signature: "pub fn stop_with_parent(bool on)"
import: "use process::{Command};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/process.coil#L226"
order: 11
---

Ends the child (as [`Child::terminate`](/docs/reference/process/Child/terminate) does) when this program ends: when `main` returns, when the program exits, and when a [`signal`](/docs/reference/signal) handler stops it. A program killed outright (`SIGKILL`, a crash) cannot end its children.

Called on a `Command` value as `value.stop_with_parent(…)`.

## Parameters

| Name | Type |
|------|------|
| `on` | `bool` |

## See also

- [`Child::terminate`](/docs/reference/process/Child/terminate)
- [`signal`](/docs/reference/signal)
- [`Command`](/docs/reference/process/Command): A program to run: its arguments, environment, working directory and standard streams.
- [`Command::new`](/docs/reference/process/Command/new): A command that runs `program`, found on `PATH` unless it contains a path separator.
- [`Command::arg`](/docs/reference/process/Command/arg): Adds one argument.
- [`Command::args`](/docs/reference/process/Command/args): Adds each of `values` as an argument.
- [`Command::env`](/docs/reference/process/Command/env): Sets environment variable `key` to `value` in the child.
- [`Command::env_remove`](/docs/reference/process/Command/env_remove): Removes environment variable `key` from the child's environment.
