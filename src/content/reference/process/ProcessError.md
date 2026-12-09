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
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/process.coil#L22"
order: 1
---

Why a process call failed.

## Variants

### `Spawn(IoError)` {#variant-spawn}

The program could not be started: `IoError::NotFound` when there is
no such program, `PermissionDenied` when it is not executable,
`InvalidInput` for a NUL byte in the program, an argument or the
environment.

### `Io(IoError)` {#variant-io}

Waiting for, reading from or signalling the child failed.

## See also

- [`Stdio`](/docs/reference/process/Stdio): Where a child's standard stream goes.
