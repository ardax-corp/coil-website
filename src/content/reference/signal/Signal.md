---
slug: "signal/Signal"
title: "Signal"
description: "A signal a handler can be registered for. Windows has only Interrupt (Ctrl+C), Quit (Ctrl+Break), Hangup (the console closing) and Terminate (logoff or shutdown)."
module: "signal"
kind: "enum"
name: "Signal"
signature: "enum Signal"
import: "use signal::{Signal};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/signal.coil#L11"
order: 0
---

A signal a handler can be registered for. Windows has only [`Interrupt`](/docs/reference/signal/Signal#variant-interrupt) (Ctrl+C), [`Quit`](/docs/reference/signal/Signal#variant-quit) (Ctrl+Break), [`Hangup`](/docs/reference/signal/Signal#variant-hangup) (the console closing) and [`Terminate`](/docs/reference/signal/Signal#variant-terminate) (logoff or shutdown).

## Variants

### `Interrupt` {#variant-interrupt}

`SIGINT`: Ctrl+C in a terminal.

### `Terminate` {#variant-terminate}

`SIGTERM`: a polite request to end (`kill`, a service manager).

### `Hangup` {#variant-hangup}

`SIGHUP`: the terminal went away.

### `Quit` {#variant-quit}

`SIGQUIT`: Ctrl+\ in a terminal (Ctrl+Break on Windows).

### `User1` {#variant-user1}

`SIGUSR1`: means what the program says it means.

### `User2` {#variant-user2}

`SIGUSR2`: means what the program says it means.

### `WindowChange` {#variant-windowchange}

`SIGWINCH`: the terminal changed size.

### `Child` {#variant-child}

`SIGCHLD`: a child process ended or stopped.

### `Pipe` {#variant-pipe}

`SIGPIPE`: a write to a pipe nobody reads.

### `Alarm` {#variant-alarm}

`SIGALRM`: a timer expired.

### `Continue` {#variant-continue}

`SIGCONT`: the process was continued after a stop.

### `Other(int)` {#variant-other}

Any other signal, by this platform's number.

## Methods

| Name | Description |
|------|-------------|
| [`number`](/docs/reference/signal/Signal/number) | This platform's number for the signal (`2` for [`Interrupt`](/docs/reference/signal/Signal#variant-interrupt)), or `-1` when it has no such signal. |
| [`exit_code`](/docs/reference/signal/Signal/exit_code) | The exit status a shell reports for a process this signal ended: `128 + number()` (`130` for [`Interrupt`](/docs/reference/signal/Signal#variant-interrupt)), or `-1` when this platform has no such signal. |

## See also

- [`Action`](/docs/reference/signal/Action): What the program does after a handler ran.
- [`SignalError`](/docs/reference/signal/SignalError): Why a handler could not be registered.
