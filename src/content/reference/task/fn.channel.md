---
slug: "task/fn.channel"
title: "channel"
description: "Creates a channel that holds up to capacity values."
module: "task"
kind: "fn"
name: "channel"
signature: "fn channel<T>(int capacity) -> Channel<T>"
import: "use task::{channel};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/prelude/task.coil#L318"
order: 10
---

Creates a channel that holds up to `capacity` values.

## Parameters

| Name | Type |
|------|------|
| `capacity` | `int` |

## Returns

`Channel<T>`

## Panics

Panics when `capacity` is less than 1.

## See also

- [`scope`](/docs/reference/task/fn.scope): Runs `body` with a `Scope` for starting child tasks, and returns its value once `body` and every child have finished.
- [`sleep`](/docs/reference/task/sleep): Suspends the current task for at least `ms` milliseconds; other tasks run meanwhile.
- [`yield_now`](/docs/reference/task/yield_now): Lets other ready tasks run before the current one continues.
- [`next_frame`](/docs/reference/task/next_frame): Ends this frame of a loop that draws: call it once per turn of a `while` loop in `main` (or in a task) that updates and draws.
- [`timeout`](/docs/reference/task/timeout): Runs `body` as a task and cancels it if it has not finished after `ms` milliseconds.
- [`shield`](/docs/reference/task/shield): Runs `body` so that a cancel waits for it to finish instead of interrupting it.
- [`blocking`](/docs/reference/task/blocking): Runs `work` on another OS thread and waits for its result; only the current task waits, the others keep running.
- [`blocking_with`](/docs/reference/task/blocking_with): Like `blocking`, passing `arg` to `work` (it is copied to the other thread, like `thread::spawn(work, arg)`).
