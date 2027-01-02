---
slug: "process/ProcessError"
title: "ProcessError"
description: "Why a process call failed."
module: "process"
kind: "enum"
name: "ProcessError"
signature: "enum ProcessError"
import: "use process::{ProcessError};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/4e370ed3dd0e02bcb83aa7eb4642ca32b528a65f/compiler/src/prelude/process.coil#L22"
order: 1
---

Why a process call failed.

## Variants

### `Spawn(IoError)` {#variant-spawn}

The program could not be started: [`io::IoError::NotFound`](/docs/reference/io/IoError#variant-notfound) when there is
no such program, `PermissionDenied` when it is not executable,
`InvalidInput` for a NUL byte in the program, an argument or the
environment.

### `Io(IoError)` {#variant-io}

Waiting for, reading from or signalling the child failed.

## See also

- [`io::IoError`](/docs/reference/io/IoError)
- [`Stdio`](/docs/reference/process/Stdio): Where a child's standard stream goes.
