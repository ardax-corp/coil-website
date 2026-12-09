---
slug: "process/exec"
title: "exec"
description: "Runs program with argv (the arguments after the program name) and waits for it. It shares this process's working directory, environment and standard streams. Returns the exit code (128 + signal on POSIX when a signal ended it)."
module: "process"
kind: "fn"
name: "exec"
signature: "fn exec(string program, Vec<string> argv) -> Result<int, ProcessError>"
import: "use process::{exec};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/process.coil#L142"
order: 5
---

Runs `program` with `argv` (the arguments after the program name) and waits for it. It shares this process's working directory, environment and standard streams. Returns the exit code (`128 + signal` on POSIX when a signal ended it).

## Parameters

| Name | Type |
|------|------|
| `program` | `string` |
| `argv` | `Vec<string>` |

## Returns

`Result<int, ProcessError>`

## Errors

`Err(ProcessError::Spawn(e))` when the program could not be started.

## Examples

```coil
use process::{exec};
use tests::assert;
let code = exec("sh", ["-c", "exit 3"]).unwrap_or(-1);
assert!(code == 3);
```
