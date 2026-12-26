---
slug: "task/sleep"
title: "sleep"
description: "Suspends the current task for at least ms milliseconds; other tasks run meanwhile."
module: "task"
kind: "fn"
name: "sleep"
signature: "fn sleep(int ms)"
import: "use task::{sleep};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/prelude/task.coil#L181"
order: 5
---

Suspends the current task for at least `ms` milliseconds; other tasks run meanwhile.

Outside a [`scope`](/docs/reference/task/fn.scope), it sleeps the thread.

## Parameters

| Name | Type |
|------|------|
| `ms` | `int` |

## See also

- [`task::scope`](/docs/reference/task/fn.scope)
- [`yield_now`](/docs/reference/task/yield_now): Lets other ready tasks run before the current one continues.
- [`next_frame`](/docs/reference/task/next_frame): Ends this frame of a loop that draws: call it once per turn of a `while` loop in `main` (or in a task) that updates and draws.
- [`timeout`](/docs/reference/task/timeout): Runs `body` as a task and cancels it if it has not finished after `ms` milliseconds.
- [`shield`](/docs/reference/task/shield): Runs `body` so that a cancel waits for it to finish instead of interrupting it.
- [`channel`](/docs/reference/task/fn.channel): Creates a channel that holds up to `capacity` values.
- [`blocking`](/docs/reference/task/blocking): Runs `work` on another OS thread and waits for its result; only the current task waits, the others keep running.
- [`blocking_with`](/docs/reference/task/blocking_with): Like `blocking`, passing `arg` to `work` (it is copied to the other thread, like `thread::spawn(work, arg)`).
