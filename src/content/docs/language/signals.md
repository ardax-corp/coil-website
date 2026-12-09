---
title: "Signals: Ctrl+C, SIGTERM and cleanup"
description: "Run a handler when the program gets Ctrl+C, SIGTERM or another signal, stop it cleanly with every defer run, and keep child processes from outliving it."
---

# Signals

Without a handler, Ctrl+C or a `kill` ends a Coil program at once: no
`defer` runs, files stay half written and child processes keep going.
Register a handler with `signal::on` and the program decides what happens:

```coil no_run
use signal::{Signal, Action};
use io::sync::println;
use clock::sleep_ms;

fn main() {
    let _ = signal::on(Signal::Interrupt, fn (Signal s) => Action::Default);
    defer {
        let _ = println("cleaned up");
    }
    sleep_ms(60000);
}
```

Press Ctrl+C and the program prints `cleaned up`, then ends the way Ctrl+C
ends a program (a shell sees exit status `130`).

## What a handler returns

The handler gets the signal and returns an `Action`:

| Action | What happens |
|--------|--------------|
| `Action::Continue` | The program keeps running, as if the signal had not come. |
| `Action::Exit(code)` | The program stops, every `defer` runs, then it exits with `code`. |
| `Action::Default` | It stops the same way, then ends as the signal would have ended it. |

Stopping means every running function returns early at its next call or
loop iteration, on every thread and in every task, and runs its `defer`s on
the way out. Waits wake up for it: `clock::sleep`, reads from stdin and
sockets, `recv` on a channel, `Child::wait` and task scopes. Once `main` has
returned, the process ends. A second signal while the program unwinds ends
it at once, so a stuck cleanup can still be interrupted.

A long computation that wants to say why it stopped early can check
`signal::stopping()`.

`Action::Continue` makes a signal into an event. This counts Ctrl+C presses
and stops on the third:

```coil no_run
use signal::{Signal, Action};
use thread::Atomic;
use io::sync::println;
use clock::sleep_ms;

fn main() {
    let presses = Atomic::new(0);
    let _ = signal::on(Signal::Interrupt, fn (Signal s) use (presses) {
        if presses.add(1) < 2 {
            let _ = println("press Ctrl+C again to quit");
            return Action::Continue;
        }
        return Action::Exit(0);
    });
    sleep_ms(60000);
}
```

## Where the handler runs

The handler runs on a runtime thread of its own, never inside the code the
signal interrupted. It may allocate, print, take locks and send on
channels. Like a `thread::spawn` body, it sees copies of what it captures
and of the module's `let` values as they were when it was registered, so
share state through a channel, an `Atomic` or a `Shared` value, as above.
What it captures must be `Send`, as for a spawned thread: capturing a value
that is not is a compile error (E0119).

More than one handler may be registered for a signal; they run in the
order they were registered. `signal::on` returns a `Handler`, and
`Handler::remove` unregisters it. Once the last handler for a signal is
removed, the signal behaves as it did before.

`signal::on_each` registers one handler for several signals and returns a
`Handler` for each:

```coil no_run
use signal::{Signal, Action};

fn main() {
    let _ = signal::on_each([Signal::Interrupt, Signal::Terminate], fn (Signal s) => Action::Exit(0));
}
```

## Ignoring a signal, and the default back

`signal::ignore(sig)` removes every handler of `sig` and has the OS discard
it, so the program goes on as if it never came. `signal::reset(sig)`
removes the handlers and gives the signal its default action back: for
`Interrupt` and `Terminate` that ends the program at once, with no
`defer`s run. Both fail with the same `SignalError`s as `signal::on`.

On Unix, ignoring `Signal::Child` also means ended children are not kept
for `Child::wait`: do not ignore it in a program that waits for children.

## Which signals

`Signal` names the common ones: `Interrupt` (Ctrl+C), `Terminate`
(`SIGTERM`, what `kill` and service managers send), `Hangup`, `Quit`,
`User1`, `User2`, `WindowChange`, `Child`, `Pipe`, `Alarm` and `Continue`.
`Signal::Other(n)` is any other signal by its number on this platform, and
`Signal::number()` and `signal::from_number(n)` convert both ways.
`Signal::exit_code()` is the status a shell reports for a process the
signal ended (`130` for `Interrupt`).

`signal::on` fails with:

- `SignalError::Forbidden` for `SIGKILL`, `SIGSTOP` and faults such as
  `SIGSEGV`, which no program may handle.
- `SignalError::Unsupported` for a signal this platform does not have. The
  wasm playground has no signals at all.
- `SignalError::InUse` when the program that embeds Coil installed its own
  handler for the signal.

Windows has `Interrupt` (Ctrl+C), `Quit` (Ctrl+Break), `Hangup` (the
console window closing) and `Terminate` (logoff or shutdown).

## Child processes

A program that stops cleanly should not leave its children behind. Coil
helps in three ways:

- A `Child` that is dropped while it still runs is waited for in the
  background, so it never stays a zombie.
- `Command::stop_with_parent(true)` ties a child to the program: when the
  program ends, by returning from `main`, by `env::exit` or by a signal,
  every tied child that still runs gets `SIGTERM` (on Windows it is ended).
- `Command::process_group(true)` starts the child in a process group of its
  own, so a terminal's Ctrl+C reaches only the parent, which can then stop
  the child itself with `Child::interrupt` or `Child::terminate`, or send
  any other signal with `Child::signal(Signal::Hangup)`.

```coil no_run
use process::Command;
use signal::{Signal, Action};

fn main() {
    let _ = signal::on(Signal::Terminate, fn (Signal s) => Action::Exit(0));
    let c = Command::new("sleep");
    c.arg("600");
    c.stop_with_parent(true);
    let worker = c.spawn()?;
    let _ = worker.wait();
}
```

A program killed outright (`SIGKILL`, a crash) cannot stop its children;
nothing in the process runs any more.

## Limits

- A call into C (an `extern` function) is not interrupted: the stop
  reaches the program when the call returns.

The compiler's warning that a `defer` before an endless loop never runs
(E0123) is not given in a program that registers a handler, since a stop
ends the loop and runs the `defer`.

The `signal` and `process` reference pages list every function.
