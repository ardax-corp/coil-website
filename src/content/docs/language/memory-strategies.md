---
title: "Memory strategies"
description: "Choose how a program's memory is managed at compile time: reference counts (the default), an arena, or a tracing collector, plus arena regions inside a counting program and #[no_alloc] functions."
---

# Memory strategies

A Coil program's memory belongs to one *strategy*, chosen when it is
compiled. The strategy decides which objects carry a count, what frees the
others and whether a collector runs. What the program computes does not
change: values are still copied on write, and a `drop` still runs at the end
of the scope that owns its object. What changes is when memory comes back,
how much the program allocates on the way, and how fast it runs.

| Strategy | `--memory` | What frees an object | Collector |
|----------|------------|----------------------|-----------|
| `Counting` (default) | `rc` | its count reaching zero, or the compiler's early free | the cycle collector, for the few types that can form a cycle |
| `Arena` | `arena` | the end of its heap: the program, a thread, or a region | none |
| `MarkSweep` | `gc` | the tracing collector, once nothing reaches it | mark and sweep, as the heap grows or on `gc::collect` |
| `NoFree` | `none` | the end of its heap | none (experimental) |

[Memory management](/docs/language/memory) describes `Counting`, which is
what every program gets unless it asks for another.

## Choosing one

Put `#[memory(Name)]` on the entry module's `fn main`:

```coil
use io::sync::println;

class Point {
    pub x: int,
    pub y: int,
}

fn total(int n) -> int {
    let sum = 0;
    for i in 0..n {
        let p = new Point(i, i + 1);
        sum = sum + p.x + p.y;
    }
    return sum;
}

#[memory(MarkSweep)]
fn main() {
    let _ = println(total(1000).show());
}
```

Output:

```text
1000000
```

`coil --memory gc FILE` (and `coil test`, `coil compile`, `coil package`)
chooses the same without the attribute; in a spool
project, `[memory] strategy = "MarkSweep"` in `coil.toml` passes it. A flag
that names another strategy than `fn main`'s is error `E0416`, and so is
`#[memory]` on any other function or a name the compiler does not know.

The compiled program records its strategy: a `.ccoil` built for one runs
only under that strategy, and a packaged binary carries it.

## Resources are always counted

Under every strategy, a *resource* keeps its count: an instance of a class
with a `fn drop()`, a suspended generator, a `Stream`, a handle. Its `drop`
runs when its last owner lets go, at the end of the scope that owns it, as
under `Counting`. Only the memory of everything else is managed differently.

## Arena

An `Arena` program counts nothing but resources. Every other object stays
until its heap ends: the program's heap at exit, a thread's or a task's when
it finishes. Allocation is a pointer bump and no count is ever updated, so a
short-lived program or a batch job that builds and drops one big structure
runs with the least work. A program that keeps making garbage in a loop
grows without bound.

`gc::collect` does nothing in an `Arena` program, and `gc::heap_bytes` only
grows.

## MarkSweep

A `MarkSweep` program counts nothing but resources either; a tracing
collector frees the rest. It runs as the heap grows (when the bytes
allocated since the last collection pass a threshold that the last
collection set) and when the program calls
[`gc::collect`](/docs/reference/gc/collect). It marks everything the
program can still reach and frees the rest; a resource that only garbage
held is dropped right after. Each thread's heap collects its own objects on
its own thread.

Stacks are read *conservatively*: any word on a stack that looks like the
address of an object keeps that object. So a local that a running function
no longer uses can keep its object until the function returns, and a
[`gc::Weak`](/docs/reference/gc/Weak) can still find an object for a while
after its last use. Code that needs an object gone at a known point should
make it a resource (`fn drop()`) or run under `Counting`.

On wasm, and under `COIL_NO_FIBERS=1`, where generators and tasks keep their
frames on the heap, the collector does not run yet: a `MarkSweep` program
there behaves like an `Arena` one.

## What each costs

Measured on the performance dashboard's benchmarks against
`Counting` (native code, `-O aggressive`):

| Benchmark | Instructions, `MarkSweep` | Instructions, `Arena` | Wall time, rc / gc / arena (s) | Peak memory, rc / gc / arena (MiB) |
|---|---|---|---|---|
| binary_trees | +34% | -19% | 0.17 / 0.35 / 0.38 | 10 / 26 / 401 |
| hashmap | -1% | -2% | 0.22 / 0.22 / 0.22 | 68 / 68 / 67 |
| strings | +31% | +1% | 0.15 / 0.21 / 0.19 | 96 / 145 / 208 |
| word_freq | +30% | +1% | 0.26 / 0.45 / 0.27 | 74 / 186 / 177 |
| object_walk | +37% | -22% | 0.56 / 0.46 / 0.36 | 83 / 98 / 74 |
| json_walk | +16% | -15% | 0.61 / 0.84 / 0.55 | 330 / 373 / 365 |
| csv_group | +11% | -4% | 0.30 / 0.34 / 0.26 | 177 / 190 / 192 |
| logparse | +14% | -3% | 0.41 / 0.56 / 0.73 | 69 / 102 / 535 |

`Arena` does the least work and wins where a program keeps most of what it
makes; it loses badly where a program makes and drops a lot
(binary_trees, logparse). `MarkSweep` bounds that memory at the cost of the
marking: each collection walks everything still live, so a program that
keeps a large structure pays for it again as the heap grows. `Counting`
gives memory back the soonest and stays the default.

## Regions

Inside a `Counting` program, a block can put its objects in an arena of its
own:

```coil
use io::sync::println;

class Node {
    pub v: int,
    pub next: Option<Node>,
}

fn sum(Option<Node> n) -> int {
    let s = 0;
    let cur = n;
    while let Option::Some(x) = cur {
        s = s + x.v;
        cur = x.next;
    }
    return s;
}

fn main() {
    let total = 0;
    #[memory(Arena)]
    region {
        let list: Option<Node> = Option::None;
        for k in 0..1000 {
            list = Option::Some(new Node(k, list));
        }
        total = sum(list);
    }
    let _ = println(total.show());
}
```

Output:

```text
499500
```

The compiler decides at compile time which of the region's allocations go
into it: those whose objects nothing reaches once the region ends. They are
made without counts and all given back at the region's `}`. Whatever the
region hands out (a value it assigns to an outer variable, an object it
stores into an outer one, a resource) is allocated and counted as anywhere
else, so nothing outlives its memory.

- Control cannot leave a region before its `}`: a `return`, `raise`, `?`,
  `yield`, `defer` or `break` out of it is error `E0416`.
- Only `Arena` regions run beside the program's strategy. In an `Arena` or
  `MarkSweep` program an `Arena` region is a plain block.
- A bare `region { }` names the program's strategy, and is a plain block.
- A region with `#[memory(…)]` outside the entry module needs the
  `--allow-memory=MODULE` grant (error `E0414`), so a library cannot change
  how your program's memory is managed without your say.

## Functions that never allocate

`#[no_alloc]` on a function makes the compiler check that it, and every
function it calls however deep, allocates nothing, counts nothing, copies
nothing on write and calls nothing it cannot see into, under the build's
strategy. It suits code with a deadline (it combines with
[`#[realtime]`](/docs/language/realtime)) and the fast paths of a memory
strategy:

```coil
use io::sync::println;

#[no_alloc]
fn mix(int a, int b) -> int {
    return (a * 31) ^ b;
}

fn main() {
    let _ = println(mix(1, 2).show());
}
```

Output:

```text
29
```

A function that allocates fails the build with `E0415`, at the place it
allocates:

```coil fail
#[no_alloc]
fn pair(int a, int b) -> Vec<int> {
    return [a, b];
}

fn main() {}
```

```text
Error: [E0415] `#[no_alloc]` function `pair` allocates an array
```

The virtual module `mem::raw` gives such code memory to work on: `load8` to
`load64`, `store8` to `store64`, `cas64`, `fetch_add64` and `copy`
(`memmove`), each on an address held as an `int`. A module that uses it
needs `--allow-memory` (every module) or `--allow-memory=MODULE` (that
module and the ones under it), which `-A` does not include; memory to point
at comes from `extern "c"` (`malloc`, `mmap`) under `--allow-libc`.

```coil ignore
use mem::raw::{load64, store64};

#[no_alloc]
fn bump(int top, int n) -> int {
    let at = load64(top);
    store64(top, at + n);
    return at;
}
```

## Seeing what a strategy does

- In [`coil debug`](/docs/language/cli), `info memory` prints the program's
  strategy, live objects and bytes by kind (counted, traced, never freed),
  the collections run so far and the open regions. `coil debug --memory gc`
  debugs under another strategy.
- `COIL_RC_LEAKS=1` prints at exit what is still allocated; under `Arena`
  and `MarkSweep` it names the strategy and lists only counted objects.
- `gc::heap_bytes()` reports the heap's size under every strategy.

## In a spool project

See [Project configuration](/docs/language/project-config) for the rest of `coil.toml`.

```toml
[memory]
strategy = "Arena"   # Counting (default), Arena, MarkSweep or NoFree
allow = ["pool"]     # modules that may use mem::raw and name a region's strategy
```

`[permissions] memory = true` grants `--allow-memory` to every module; like
`libc`, it is not part of `all`.

## Related

- [Memory management](/docs/language/memory): the `Counting` strategy, copy-on-write and early frees
- [Realtime functions](/docs/language/realtime)
- [Permissions](/docs/language/permissions)
- [`gc`](/docs/reference/gc)
