---
slug: "task/next_frame"
title: "next_frame"
description: "Ends this frame of a loop that draws: call it once per turn of a while loop in main (or in a task) that updates and draws."
module: "task"
kind: "fn"
name: "next_frame"
signature: "fn next_frame()"
import: "use task::{next_frame};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/task.coil#L200"
order: 7
---

Ends this frame of a loop that draws: call it once per turn of a `while` loop in `main` (or in a task) that updates and draws.

In a wasm module a web page drives, the task waits here for the page's
next animation frame, so the page draws and stays responsive. Anywhere
else it lets other ready tasks run, as [`yield_now`](/docs/reference/task/yield_now) does, and returns: a
native program paces its frames with its graphics library's vsync.

## See also

- [`task::yield_now`](/docs/reference/task/yield_now)
- [`scope`](/docs/reference/task/fn.scope): Runs `body` with a `Scope` for starting child tasks, and returns its value once `body` and every child have finished.
- [`sleep`](/docs/reference/task/sleep): Suspends the current task for at least `ms` milliseconds; other tasks run meanwhile.
- [`timeout`](/docs/reference/task/timeout): Runs `body` as a task and cancels it if it has not finished after `ms` milliseconds.
- [`shield`](/docs/reference/task/shield): Runs `body` so that a cancel waits for it to finish instead of interrupting it.
- [`channel`](/docs/reference/task/fn.channel): Creates a channel that holds up to `capacity` values.
- [`blocking`](/docs/reference/task/blocking): Runs `work` on another OS thread and waits for its result; only the current task waits, the others keep running.
- [`blocking_with`](/docs/reference/task/blocking_with): Like `blocking`, passing `arg` to `work` (it is copied to the other thread, like `thread::spawn(work, arg)`).
