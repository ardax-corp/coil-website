---
title: Chapter 14 — Threads
description: "Running CPU-heavy work in parallel on OS threads with spawn and join, passing values over channels, and sharing state with a mutex."
---

# Chapter 14 — Threads

Tasks (chapter 13) take turns on one thread, which is ideal for waiting but
does nothing for heavy computation. Threads run truly in parallel on
several CPU cores. Each thread has its own memory. A value that moves
between threads is not copied, but it behaves as a copy: a thread that
changes it changes its own copy, so two threads can never change the same
object at the same time.

Everything here comes from the built-in [`thread`](/docs/reference/thread)
module. Its functions report failures in three error sets: `spawn`, `join`
and `detach` return a `ThreadError`, channel functions a `ChannelError`,
and lock functions a `LockError`.

A thread that panics does not take the program down. Its `join` returns
`Err(ThreadError::Panicked(message))` with the panic's message, the same
way `task::join` reports `TaskError::Panicked`. `JoinFailed` means the
handle was already joined or detached.

## spawn and join

`spawn(f)` runs the function `f` on another thread, and `spawn(f, arg)`
passes it one argument. `join` waits for the thread and returns what `f`
returned:

```coil
use io::sync::{println};
use string::{format};
use thread::{spawn, join};

fn count_primes(int limit) -> int {
    let count = 0;
    for n in 2..limit {
        let prime = true;
        let d = 2;
        while d * d <= n {
            if n % d == 0 {
                prime = false;
                break;
            }
            d++;
        }
        if prime {
            count++;
        }
    }
    return count;
}

fn both() -> Result<(int, int), ThreadError> {
    let small = spawn(count_primes, 50000)?;
    let large = spawn(count_primes, 60000)?;
    return Ok((join(small)?, join(large)?));
}

fn main() {
    match both() {
        Ok(counts) => {
            println(format("%i primes below 50000, %i below 60000", counts[0], counts[1]))?;
        },
        Err(e) => {
            println("thread failed: " + e.show())?;
        },
    }
}
```

Output:

```text
5133 primes below 50000, 6057 below 60000
```

The two counts run at the same time. `both` returns its own
`Result<…, ThreadError>`, because, as chapter 6 explained, one function
uses `?` with one error type; `main` only prints.

The argument, and anything a lambda captures with `use (…)`, goes to the
new thread without being copied. It still behaves as a copy: whichever side
changes it first gets a copy of its own to change, so changes a thread
makes are not seen by the caller. Return results instead, or use a channel
or a mutex.

## What may cross threads: `Send` and `Sync`

Two marker traits say which values may cross threads. Nobody implements
them: the compiler works them out from what a type is made of.

- `Send`: a value of the type may be handed to another thread. A spawned
  function's argument and result, a lambda's `use` captures, a value sent on
  a channel and a value put in a `Mutex` or `RwLock` must be `Send`.
- `Sync`: several threads may read one value of the type at the same time.
  Automatic parallelism (`--auto-par`) shares only `Sync` values between its
  workers, and it reads them in place without copying.

Numbers, strings, enums without payloads, and tuples, records, arrays,
`Vec`s, `HashMap`s, enums and value classes made of such values are both.
`Mutex<T>`, `RwLock<T>`, `Sender<T>` and `Receiver<T>` are both when `T` is
`Send`, and `Atomic` and `SharedBuffer<T>` are both. A `shared`, `view` or `drop` class is one object with one identity,
so it is `Send` and `Sync` only when every field is `readonly` (or the class
is `shared readonly class`). Streams, coroutines, thread handles, libraries,
weak and root handles, FFI pointers and function values are neither.

A generic function that hands its `T` to another thread needs `T` to be
`Send`. The compiler infers that, and checks it wherever the function is
called. You can also say it with a bound:

```coil no_run
use thread::{spawn, join, ThreadError};

fn on_thread<T: Send>(T x) -> Result<T, ThreadError> {
    let t = spawn(fn (T v) => v, x)?;
    return join(t);
}
```

Passing a value that is not `Send` is error `E0119`. The message names the
part of the type that may not cross and why. To share state that changes,
put it in a `Mutex`, or make every field `readonly`.

## Sharing one value: `Shared`

A `spawn` hands its argument over without copying it, but every thread that
holds it keeps count of its uses, and a change on either side copies it. For
a table of a million rows that eight threads only read, wrap it in
`Shared::new` once: it is frozen, every thread reads the same value in place
with no counting at all, and nobody can change it.

```coil
use io::sync::{println};
use string::{format};
use thread::{spawn, join, Shared, Thread, ThreadError};

fn longest(readonly Vec<string> words, int from, int to) -> int {
    let best = 0;
    for i in from..to {
        if words[i].len() > best {
            best = words[i].len();
        }
    }
    return best;
}

fn search(Shared<Vec<string>> words) -> Result<int, ThreadError> {
    let n = words.get().len();
    let half = n / 2;
    let a = spawn(fn (int from) use (words, half) => longest(words.get(), from, half), 0)?;
    let b = spawn(fn (int from) use (words, n) => longest(words.get(), from, n), half)?;
    let left = join(a)?;
    let right = join(b)?;
    return Ok(if left > right { left } else { right });
}

fn main() {
    let words: Vec<string> = ["ant", "giraffe", "bee", "hippopotamus", "owl", "zebra"];
    let shared = Shared::new(words);
    println(format("%v", search(shared)))?;
}
```

Output:

```text
Ok(12)
```

The value must be `Sync`, and from then on nobody changes it: `get` gives
it as `readonly`. A shared value lives until the program ends, so make it
once and read it many times.

## Channels

`channel()` makes a pair: index `0` is the sending end and `1` the receiving
end. `send` puts a value in, `recv` waits for the next one, and `close`
tells the receiver no more values are coming. To send work to a thread and
get answers back, use two channels:

```coil
use io::sync::{println};
use string::{format};
use thread::{spawn, join, channel, send, recv, close, Sender, Receiver, ChannelError};

fn squarer((Receiver<int>, Sender<int>) ends) {
    while let Ok(job) = recv(ends[0]) {
        send(ends[1], job * job)?;
    }
}

fn sum_of_squares() -> Result<int, ChannelError> {
    let jobs = channel()?;
    let results = channel()?;
    let t = match spawn(squarer, (jobs[1], results[0])) {
        Ok(t) => t,
        Err(e) => panic "spawn failed: " + e.show(),
    };
    for n in 1..=3 {
        send(jobs[0], n)?;
    }
    close(jobs[0])?;
    let total = 0;
    for i in 0..3 {
        total += recv(results[1])?;
    }
    match join(t) {
        Ok(done) => done?,
        Err(e) => panic "join failed: " + e.show(),
    }
    return Ok(total);
}

fn main() {
    println(format("%v", sum_of_squares()))?;
}
```

Output:

```text
Ok(14)
```

Handles carry the type of value they hold: `Sender<int>` and
`Receiver<int>` move `int`s, `Thread<T>` joins as the `T` its function
returned, and `Mutex<T>` guards a `T`. A bare `Sender` or `Thread` lets the
compiler infer `T` from how the handle is used. Channels carry any `Send`
value.

`sum_of_squares` returns a `Result<…, ChannelError>`, because, as chapter 6
explained, one function uses `?` with one error type. Its channel calls take
`?`, and `spawn` and `join`, which report a `ThreadError`, are matched
instead. `squarer` uses `?` too, so it returns a `Result` of its own: `join`
gives back that `Result`, and `done?` passes on an error the thread hit.
Dropping it would be warning `E0136`.

### Sending a function to a worker

A worker can take different jobs on one channel. Pass a named function
or a closure to `send` or `try_send`. Each job must take the same arguments
and return the same type. This worker applies two jobs to the number 7.

```coil
use tests::assert;
use thread::{channel, send, recv, spawn, join, Receiver, ChannelError};

fn double(int n) -> int {
    return n * 2;
}

fn apply(fn(int) -> int job) -> int {
    return job(7);
}

fn worker(Receiver<fn(int) -> int> jobs) -> Result<int, ChannelError> {
    let first = recv(jobs)?;
    let second = recv(jobs)?;
    return first(7) + second(7);
}

test("one worker runs two jobs") {
    let (tx, rx) = channel()?;
    let t = spawn(worker, rx)?;
    let factor = 7;
    let scale = fn (int n) use (factor) => n * factor;
    send(tx, fn (int n) => n * 2)?;
    send(tx, scale)?;
    assert!((join(t)?)? == 63);
    let u = spawn(apply, double)?;
    assert!(join(u)? == 14);
}
```

You can also pass a function directly as the argument in
`spawn(apply, double)` when the worker takes a `fn(int) -> int`.
Here `double` is a non-generic top-level function. All jobs take a fixed
number of arguments.

The first closure needs only its argument. The second keeps the value of
`factor` from when you created it. Every `use` capture must be sendable.
Ordinary data crosses by value, and handles such as channel senders still
refer to the same channel. A job cannot borrow a variable with `use (mut x)`.

You can pass the closure directly or give it a local name like `scale`.
Use a fresh binding for another job. Reassigning the local would prevent
the compiler from knowing which captures cross the thread boundary.
A plain `fn(int) -> int` parameter alone gives no such guarantee.

## Mutex

When several threads must update one value, put it in a mutex.
`with_lock(m, f)` locks it, calls `f` with the current value, stores the
first element of what `f` returns, and gives you the second:

```coil
use io::sync::{println};
use string::{format};
use thread::{spawn, join, mutex, with_lock, Mutex, ThreadError, LockError};

fn add_thousand(Mutex<int> counter) {
    for i in 0..1000 {
        with_lock(counter, fn (int n) => (n + 1, 0))?;
    }
}

fn run_both(Mutex<int> counter) -> Result<unit, ThreadError> {
    let a = spawn(add_thousand, counter)?;
    let b = spawn(add_thousand, counter)?;
    let added_a = join(a)?;
    let added_b = join(b)?;
    if added_a.is_err() || added_b.is_err() {
        panic "a thread could not lock the counter";
    }
    return Ok(());
}

fn count() -> Result<int, LockError> {
    let counter = mutex(0)?;
    match run_both(counter) {
        Ok(_) => {},
        Err(e) => panic "thread failed: " + e.show(),
    }
    return with_lock(counter, fn (int n) => (n, n));
}

fn main() {
    println(format("%v", count()))?;
}
```

Output:

```text
Ok(2000)
```

The lock is held only while `f` runs, so no update is lost and no lock is
ever left held. Lock calls report a `LockError`, so `count` keeps them and
`run_both` keeps the thread calls, each with its own `?`. For data that is read often and written rarely,
`rwlock` with `with_read` and `with_write` lets many readers in at once.

## Counters and number buffers: `Atomic` and `SharedBuffer`

A `Mutex` takes a lock for every update. For an `int` that several threads
count with, or numbers they each fill in, two lighter types change the
value in place with no lock:

- `Atomic` is one `int` every thread sees: `load`, `store`, `add` (which
  returns the value before), `swap` and `compare_exchange`. Each update is
  one indivisible step, so no count is lost.
- `SharedBuffer<T>` is a fixed number of `int`, `float`, `float32` or `byte`
  elements: `get`, `set`, `fill`, `to_vec` and `copy_from`. A `float32` takes
  four bytes and a `byte` one, so audio or vertex data shares at its own
  size. Each read and write of an element is whole, but threads writing the
  same element race: give each thread its own elements, and read the results
  after `join`.

Both handles cross `spawn` and channels as one word, and every thread works
on the same cells. Together they make a small job system: workers take the
next job number from an `Atomic` until none is left, and write each result
into its own element of a `SharedBuffer`:

```coil
use io::sync::{println};
use string::{format};
use thread::{spawn, join, Atomic, SharedBuffer, Thread};

// The cost of job `j`: how many steps the Collatz sequence from `j + 1`
// takes to reach 1.
fn steps(int j) -> int {
    let n = j + 1;
    let count = 0;
    while n != 1 {
        n = if n % 2 == 0 { n / 2 } else { 3 * n + 1 };
        count = count + 1;
    }
    return count;
}

// Take the next job until none is left, and write its result in place.
fn work(Atomic next, SharedBuffer<int> results) -> int {
    let done = 0;
    let j = next.add(1);
    while j < results.len() {
        results.set(j, steps(j));
        done = done + 1;
        j = next.add(1);
    }
    return done;
}

fn main() {
    let jobs = 10000;
    let next = Atomic::new(0);
    let results: SharedBuffer<int> = SharedBuffer::new(jobs);
    let workers: Vec<Thread<int>> = [];
    for w in 0..4 {
        match spawn(fn (int _) use (next, results) => work(next, results), w) {
            Ok(t) => workers.push(t),
            Err(e) => panic "spawn failed: " + e.show(),
        }
    }
    let done = 0;
    for t in workers {
        match join(t) {
            Ok(n) => done = done + n,
            Err(e) => panic "a worker failed: " + e.show(),
        }
    }
    let longest = 0;
    let at = 0;
    for j in 0..jobs {
        if results.get(j) > longest {
            longest = results.get(j);
            at = j + 1;
        }
    }
    println(format("%i jobs, longest: %i steps from %i", done, longest, at))?;
}
```

Output:

```text
10000 jobs, longest: 261 steps from 6171
```

A fast worker simply takes more jobs, so the work spreads out evenly
however long each job takes. An index outside the buffer panics, naming
the index and the length.

## Tasks or threads?

| Use | When |
|-----|------|
| Tasks | Waiting on many things: sockets, files, timers. Thousands are cheap. |
| Threads | Keeping several CPU cores busy with computation. |
| Both | Tasks for IO, with `task::blocking(f)` to run heavy steps on a worker thread. |

The compiler can also parallelise some pure recursive functions on its own;
`coil dissect --effects` shows what it decided and why. See
[effects](/docs/language/effects).

## Henry's challenges

> [!henry]
> One nautilus, one shell: each thread keeps its own memory, and a value
> that crosses acts as the receiver's own copy. Use `spawn`, `join`,
> channels and mutexes.

1. Count the primes below 200000 with four threads that each count a
   quarter of the range, and add up their results. Check the total against
   a single-threaded count.

   > [!hint]
   > `count_primes` always starts at 2, so write a version that counts in
   > a range. `spawn(f, arg)` passes one argument; a tuple `(lo, hi)`
   > carries two. Remember that 0 and 1 are not primes.

   ```coil challenge=c14-1
   use io::sync::{println};
   use string::{format};
   use thread::{spawn, join};

   fn count_primes(int limit) -> int {
       let count = 0;
       for n in 2..limit {
           let prime = true;
           let d = 2;
           while d * d <= n {
               if n % d == 0 {
                   prime = false;
                   break;
               }
               d++;
           }
           if prime {
               count++;
           }
       }
       return count;
   }

   fn main() {
       let together = 0; // the four threads' counts added up
       println(format("four threads: %i, one thread: %i", together, count_primes(200000)))?;
   }
   ```

   ```text expect=c14-1
   four threads: 17984, one thread: 17984
   ```

2. Write a worker pool: three threads reading jobs from one channel and
   writing results to another. Send nine jobs and add up the results.

   > [!hint]
   > All three workers can take the same receiving end, `jobs[1]`. Close
   > the jobs channel once every job is sent, or the workers' `recv` loops
   > never end and `join` waits for ever. `spawn` and `join` fail with
   > `ThreadError` while the channel calls fail with `ChannelError`, so
   > start and join the workers in a helper that matches on them.

   ```coil challenge=c14-2
   use io::sync::{println};
   use string::{format};
   use thread::{spawn, join, channel, send, recv, close, Sender, Receiver, Thread};

   // Each job is a number; a worker sends back ten times it.
   fn worker((Receiver<int>, Sender<int>) ends) {
   }

   fn run() -> Result<int, ChannelError> {
       let jobs = channel()?;
       let results = channel()?;
       let total = 0;
       // Start three workers, send the jobs 1 to 9, add up the results.
       return Ok(total);
   }

   fn main() {
       println(format("total %v", run()))?;
   }
   ```

   ```text expect=c14-2
   total Ok(450)
   ```

3. Use a mutex holding a `Vec<string>` to collect log lines from two
   threads, then print them.

   > [!hint]
   > `with_lock` stores the first element of what the lambda returns, so
   > push onto the vector and return `(lines, 0)`. Keep that lambda free
   > of `use (…)` captures for now: a capturing lambda currently makes
   > `with_lock` fail
   > ([coil-lang#1979](https://github.com/ardax-corp/coil-lang/issues/1979)),
   > so give each thread its own function with its own text.

   ```coil challenge=c14-3
   use io::sync::{println};
   use thread::{spawn, join, mutex, with_lock, Mutex};

   fn main() {
       // Two threads push log lines onto a Mutex<Vec<string>>; print them after join.
   }
   ```

4. Check something: pass a `Counter` object from chapter 4 to a thread
   that adds one to it and returns the new value. After `join`, what does
   the thread return, and what is the caller's `c.value`? Compare with
   `bump` in chapter 4.

   ```coil challenge=c14-4
   use io::sync::{println};
   use string::{format};
   use thread::{spawn, join};

   class Counter {
       pub value: int,
   }

   fn bump(Counter c) -> int {
       c.value++;
       return c.value;
   }

   fn main() {
       let c = new Counter(0);
       match spawn(bump, c) {
           Ok(t) => {
               println(format("the thread returned %v", join(t)))?;
           },
           Err(e) => {
               println("spawn failed: " + e.show())?;
           },
       }
       println(format("c.value is %i", c.value))?;
   }
   ```

5. Check something: in `sum_of_squares`, write `join(t)?;` instead of
   the `match` on `join(t)`. What does the compiler say?

Next: [Chapter 15 — Macros](/docs/manual/tutorial/15-macros).
