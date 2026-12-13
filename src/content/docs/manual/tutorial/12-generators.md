---
title: Chapter 12 — Generators
description: "gen fn functions that yield a sequence of values lazily, looping over them with for, infinite sequences, pipelines, sending values back in, and yield from."
---

# Chapter 12 — Generators

A generator is a function that produces a sequence of values one at a
time, pausing after each. It computes the next value only when it is asked
for, so a generator can describe a long or even endless sequence without
building it in memory.

## gen fn and yield

Mark a function with `gen` and use `yield` to hand out each value. A `for`
loop runs the generator until it finishes:

```coil
use io::sync::{println};

gen fn countdown(int from) {
    let n = from;
    while n > 0 {
        yield n;
        n--;
    }
}

fn main() {
    for n in countdown(3) {
        println(n.show())?;
    }
    println("liftoff")?;
}
```

Output:

```text
3
2
1
liftoff
```

Calling `countdown(3)` does not run any of its code. It returns a paused
generator; each round of the loop resumes it until the next `yield`, and the
loop ends when the function returns. A bare `return;` anywhere in a `gen fn`
finishes the generator early, whatever type it yields.

## Endless sequences

Because values are produced on demand, a generator may never finish. The
consumer decides when to stop:

```coil
use io::sync::{println};

gen fn squares() {
    let n = 1;
    while true {
        yield n * n;
        n++;
    }
}

fn main() {
    for sq in squares() {
        if sq > 50 {
            break;
        }
        println(sq.show())?;
    }
}
```

Output:

```text
1
4
9
16
25
36
49
```

## Pipelines

A generator can take another generator as input. Its type is
`coroutine<int>` for one that yields `int`s. Chaining them builds a
pipeline in which each value flows through every stage before the next one
is produced:

```coil
use io::sync::{println};

gen fn naturals() {
    let n = 1;
    while true {
        yield n;
        n++;
    }
}

gen fn only_odd(coroutine<int> source) {
    for x in source {
        if x % 2 == 1 {
            yield x;
        }
    }
}

gen fn take(coroutine<int> source, int count) {
    let left = count;
    for x in source {
        if left == 0 {
            break;
        }
        yield x;
        left--;
    }
}

fn main() {
    for x in take(only_odd(naturals()), 4) {
        println(x.show())?;
    }
}
```

Output:

```text
1
3
5
7
```

## Resuming by hand

A `for` loop gives you each item. Drive a generator by hand when you
also need its final result. Each `resume` produces a `GeneratorStep`.
Match both variants to distinguish another item from completion.

```coil
use io::sync::println;

gen fn steps() -> coroutine<string, unit, int> {
    yield "mix";
    yield "bake";
    return 2;
}

fn main() {
    let recipe = steps();
    while true {
        match resume recipe {
            GeneratorStep::Yielded(step) => { let _ = println(step); },
            GeneratorStep::Returned(count) => {
                let _ = println(count.show());
                break;
            },
        }
    }
}
```

This prints `mix`, `bake` and `2` on separate lines. The `Returned` arm
gets the final result and exits the loop. You only need `done(recipe)`
if you want to check the handle without advancing it. Resuming after
completion panics.

The [handle type](/docs/language/types#coroutine-types-coroutiney-s-r)
lists the item, send and return types in order. A bare return or falling
off the end completes with `Returned(())`. When you know which step to
expect, use `expect_yield()` or `expect_return()`. Each panics if it gets
the other variant.

## Sending values in

Start the generator with a plain `resume`. Sending before the first yield
panics. At a suspended yield, `resume g with value` makes the expression
evaluate to `Some(value)`. A plain resume gives it `None`. This running
average stops when the caller resumes without a number.

```coil
use io::sync::{println};
use string::{format};

gen fn running_average() {
    let total = 0.0;
    let count = 0.0;
    while true {
        let reply = yield total / count;
        let x = match reply {
            Some(value) => value,
            None => { return; },
        };
        total += x;
        count += 1.0;
    }
}

fn main() {
    let avg = running_average();
    resume avg;                        // run to the first yield
    resume avg with 10.0;
    let now = (resume avg with 20.0).expect_yield();
    println(format("average %f", now))?;
}
```

Output:

```text
average 15.0
```

The first `resume` starts the generator and runs it to its first `yield`;
the next two sends produce averages of 10 and 15.

## yield from

`yield from other` forwards each yielded item and sends replies back to the
child. The expression evaluates to the child's final result, so you can
write `let result = yield from other;` to use it. Here we discard it.

```coil
use io::sync::{println};

gen fn greeting() {
    yield "hello";
    yield "there";
}

gen fn conversation() {
    yield from greeting();
    yield "bye";
}

fn main() {
    for word in conversation() {
        println(word)?;
    }
}
```

Output:

```text
hello
there
bye
```

## Generators and tasks

Generators are for producing values. To run several pieces of work at the
same time, for example to wait on many network connections, use tasks,
the subject of the next chapter. Your own types can also be used in `for`
loops by implementing the [`Iterator`](/docs/reference/prelude/Iterator)
trait, which is sometimes simpler than a generator when the state is
already in an object.

## Henry's challenges

> [!henry]
> A nautilus adds one chamber at a time and never builds ahead. Generators
> work the same way. Use `gen fn`, `yield`, `resume` and `yield from`.

1. Write `gen fn fibonacci()` and print the Fibonacci numbers below 1000.

   > [!hint]
   > Let the generator run for ever and stop in the consumer: the `for`
   > loop `break`s at the first number that reaches 1000.

   ```coil challenge=c12-1
   use io::sync::{println};

   gen fn fibonacci() {
       yield 0;
   }

   fn main() {
       for f in fibonacci() {
           if f >= 1000 {
               break;
           }
           println(f.show())?;
       }
   }
   ```

   ```coil check=c12-1
   use tests::assert;
   use solution::{fibonacci};

   test("the first ten are 0, 1, 1, 2, 3, 5, 8, 13, 21, 34") {
       let got: Vec<int> = [];
       for f in fibonacci() {
           if got.len() == 10 {
               break;
           }
           got.push(f);
       }
       assert!(got.show() == "[0, 1, 1, 2, 3, 5, 8, 13, 21, 34]", "got " + got.show());
   }

   test("there are 17 below 1000, the last is 987") {
       let below: Vec<int> = [];
       for f in fibonacci() {
           if f >= 1000 {
               break;
           }
           below.push(f);
       }
       assert!(below.len() == 17 && below[16] == 987, "got " + below.show());
   }
   ```

2. Write `gen fn lines_of(string text)` that yields one line at a time, and
   use it with a `take` like the one above to print the first two lines.

   > [!hint]
   > `take` above accepts a `coroutine<int>`. Lines are strings, so your
   > copy takes a `coroutine<string>`.

   ```coil challenge=c12-2
   use io::sync::{println};

   gen fn lines_of(string text) {
       // Yield one line at a time.
   }

   gen fn naturals() {
       let n = 1;
       while true {
           yield n;
           n++;
       }
   }

   gen fn take(coroutine<int> source, int count) {
       let left = count;
       for x in source {
           if left == 0 {
               break;
           }
           yield x;
           left--;
       }
   }

   fn main() {
       for line in take(lines_of("one\ntwo\nthree\nfour"), 2) {
           println(line)?;
       }
   }
   ```

   ```coil check=c12-2
   use tests::assert;
   use solution::{lines_of, take};

   test("lines_of yields every line") {
       let got: Vec<string> = [];
       for line in lines_of("one\ntwo\nthree") {
           got.push(line);
       }
       assert!(got.show() == ["one", "two", "three"].show(), "got " + got.show());
   }

   test("take(lines_of(…), 2) gives the first two lines") {
       let got: Vec<string> = [];
       for line in take(lines_of("one\ntwo\nthree\nfour"), 2) {
           got.push(line);
       }
       assert!(got.show() == ["one", "two"].show(), "got " + got.show());
   }
   ```

3. Write a generator that receives words with `resume … with` and yields
   how many distinct words it has seen so far.

   > [!hint]
   > The first `resume` only starts the generator and runs it to its first
   > `yield`; the words you send after that arrive one per `yield`. A
   > `HashSet` (chapter 3) does the counting.

   ```coil challenge=c12-3
   use io::sync::{println};
   use string::{format};
   use collections::set::{HashSet};

   gen fn distinct_words() -> coroutine<int, string> {
       // Match the optional word from `let w = yield …;` and yield how many distinct
       // words came in so far.
       yield 0;
   }

   fn main() {
       let d = distinct_words();
       resume d;
       resume d with "a";
       resume d with "b";
       let n = (resume d with "a").expect_yield();
       println(format("%i distinct", n))?;
   }
   ```

   ```coil check=c12-3
   use tests::assert;
   use solution::{distinct_words};

   test("a, b, a are two distinct words") {
       let d = distinct_words();
       resume d;
       let one = (resume d with "a").expect_yield();
       let two = (resume d with "b").expect_yield();
       let still_two = (resume d with "a").expect_yield();
       assert!(one == 1 && two == 2 && still_two == 2, "got " + (one, two, still_two).show());
   }

   test("each generator counts on its own") {
       let d = distinct_words();
       let e = distinct_words();
       resume d;
       resume e;
       resume d with "x";
       let n = (resume e with "y").expect_yield();
       assert!(n == 1);
   }
   ```

4. Check something: add `let _ = println("made " + n.show());` before the
   `yield` in `naturals`, and run `take(naturals(), 3)`. How many numbers
   does `naturals` make? Change `take` so it makes exactly three.

   > [!hint]
   > `take` asks its source for the next value before checking whether it
   > still needs one. Checking `left` right after the `yield` stops the
   > loop before it pulls one value too many.

   ```coil challenge=c12-4
   use io::sync::{println};

   gen fn naturals() {
       let n = 1;
       while true {
           yield n;
           n++;
       }
   }

   gen fn take(coroutine<int> source, int count) {
       let left = count;
       for x in source {
           if left == 0 {
               break;
           }
           yield x;
           left--;
       }
   }

   fn main() {
       for x in take(naturals(), 3) {
           println(x.show())?;
       }
   }
   ```

5. Check something: print the value of the very first `resume avg` in the
   running average. What is `0.0 / 0.0`? Make the generator yield `0.0`
   until it has seen a number.

   ```coil challenge=c12-5
   use io::sync::{println};
   use string::{format};

   gen fn running_average() {
       let total = 0.0;
       let count = 0.0;
       while true {
           let reply = yield total / count;
           let x = match reply {
               Some(value) => value,
               None => { return; },
           };
           total += x;
           count += 1.0;
       }
   }

   fn main() {
       let avg = running_average();
       let first = (resume avg).expect_yield();
       println(format("first %f", first))?;
   }
   ```

   ```coil check=c12-5
   use tests::assert;
   use solution::{running_average};

   test("the first resume gives 0.0") {
       let avg = running_average();
       let first = (resume avg).expect_yield();
       assert!(first == 0.0, "got " + first.show());
   }

   test("then it averages: 10 and 20 give 15") {
       let avg = running_average();
       resume avg;
       resume avg with 10.0;
       let now = (resume avg with 20.0).expect_yield();
       assert!(now == 15.0, "got " + now.show());
   }
   ```

6. Check something: make a generator that yields once, then `resume` it
   three times, printing `done(g)` after each. When does `done` turn
   `true`, and what happens on the third `resume`?

   ```coil challenge=c12-6
   use io::sync::{println};

   gen fn once() {
       yield 1;
   }

   fn main() {
       let g = once();
       // resume it three times, printing done(g) after each
   }
   ```

Next: [Chapter 13 — Tasks](/docs/manual/tutorial/13-tasks).
