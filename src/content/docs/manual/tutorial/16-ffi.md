---
title: Chapter 16 — Calling C
description: "Calling functions in C shared libraries with extern blocks, loading libraries at run time with coil-ffi, the types that cross the boundary, and the flags that allow a library to load."
---

# Chapter 16 — Calling C

Coil can call functions in C shared libraries, which opens up the large
world of existing C code: compression, databases, graphics, cryptography.
Several [packages](/packages) (SQLite, SDL, Vulkan, TLS) are built this
way. This chapter calls a small library of your own.

C code runs outside Coil's checks, and a bug in it can crash the whole
program. Keep the C side small and wrap it in Coil functions with clear
types.

## A C library

Save this as `geom.c`:

```c
#include <stdint.h>

int64_t add(int64_t a, int64_t b) {
    return a + b;
}

double hypot2(double a, double b) {
    return a * a + b * b;
}

int64_t count_char(const char *s, int64_t c) {
    int64_t n = 0;
    for (; *s; s++) {
        if (*s == c) {
            n++;
        }
    }
    return n;
}
```

and build it as a shared library:

| Platform | Command |
|----------|---------|
| Linux | `cc -shared -fPIC -o libgeom.so geom.c` |
| macOS | `cc -dynamiclib -o libgeom.dylib geom.c` |
| Windows | `clang -shared -o geom.dll geom.c` |

## extern blocks

An `extern` block names a library and lists the functions you want from it.
After that they are called like any Coil function:

```coil ignore
use io::sync::{println};
use string::{format};

extern "geom" {
    fn add(int a, int b) -> int;
    fn hypot2(float a, float b) -> float;
    fn count_char(string s, int c) -> int;
}

fn main() {
    println(format("%i %f %i", add(40, 2), hypot2(3.0, 4.0), count_char("banana", 97)))?;
}
```

Output:

```text
42 25.0 3
```

`"geom"` is the library's *stem*: the compiler looks for `libgeom.so`,
`libgeom.dylib` or `geom.dll` in the directories given with
`--ffi-search-path`. The signatures must match the C declarations exactly;
nothing can check them.

## Allowing a library to load

Loading native code is the most powerful thing a program can do, so it
needs two things: permission to load the stem (`--allow-dload geom`), and
either the library's SHA-256 hash, so a swapped file is refused, or an
explicit statement that you trust it:

```bash
coil --root ~/coil-stdlib/src --ffi-search-path . \
  --allow-dload geom --dload-pin geom=$(sha256sum libgeom.so | cut -c1-64) main.coil

# while developing:
coil --root ~/coil-stdlib/src --ffi-search-path . \
  --allow-dload geom --dload-trusted geom main.coil
```

Without them, the compiler stops with
``E0410: `dload` of `geom` requires `--allow-dload geom` ``. The C library
itself (`"c"`) is never loaded this way: it has a grant of its own, below. In a spool project, these
settings live in `coil.toml` under `[ffi]` and in `coil.lock`; see
[coil.toml](/docs/language/project-config#ffi).

## The C library and system libraries

`extern "c"` calls the C library the process already has: `strlen`,
`getpid`, Linux's `inotify_init1`, macOS's `kqueue`. Nothing is loaded from
a file, so there is no stem to allow and no hash to pin. Instead the build
needs `--allow-libc`, because a C function can open any file, socket or
program, past every other permission. `-A` does not include it.

The same grant covers the libraries the operating system ships:
`extern "CoreFoundation"` and `extern "CoreServices"` on macOS (from
`/System/Library/Frameworks`) and `extern "kernel32"` on Windows (from
`System32`). A block for another system's library fails when the program
starts, so put it in a [`comptime if`](/docs/language/comptime#comptime-if),
which keeps only the branch for the system you build for:

```coil ignore
use io::sync::{println};
use target;

extern "c" {
    fn strlen(string s) -> int;
}

comptime if target::family() == "windows" {
    extern "kernel32" {
        fn GetCurrentProcessId() -> uint32;
    }
    fn process_id() -> int {
        return GetCurrentProcessId() as int;
    }
} else {
    extern "c" {
        fn getpid() -> int32;
    }
    fn process_id() -> int {
        return getpid() as int;
    }
}

fn main() {
    println(strlen("nautilus").show())?;
    println((process_id() > 0).show())?;
}
```

```bash
coil --root ~/coil-stdlib/src --allow-libc main.coil
```

Output:

```text
8
true
```

Functions that start programs or load code (`system`, `execve`, `fork`,
`syscall`, `dlopen`, `dlsym`, `WinExec`, `CreateProcessW`, `LoadLibraryW`,
…) need `--allow-ffi-exec` on top, so `--allow-libc` alone cannot get
around `--allow-exec`. In a spool project the grant is `libc = true` under
`[permissions]`.

### Waiting on a descriptor

Some C APIs hand back a descriptor to wait on: an inotify or kqueue
descriptor, a pipe. Blocking in a C call such as `read` or `poll` holds the
whole thread and does not stop on Ctrl+C. `io::wait_fd(fd, timeout_ms)`
waits through Coil's own event loop instead: inside a task only that task
waits while the others run, and a `signal` stop ends the wait. It returns
`Err(IoError::TimedOut)` after `timeout_ms` (a negative timeout waits
without a limit). On Windows, `io::wait_handle(handle, timeout_ms)` waits
for an event or other waitable `HANDLE` the same way.

The stdlib's [`io::watch`](https://github.com/ardax-corp/coil-stdlib/blob/859519b750b0a81ce538e3a88aac4e2e55cda7bd/src/io/watch.coil) is written
this way: inotify on Linux, FSEvents on macOS and `ReadDirectoryChangesW`
on Windows, all in Coil (see [chapter 10](/docs/manual/tutorial/10-files-and-io#watching-for-changes)).

## Types across the boundary

| Coil | C |
|------|---|
| `int` | `int64_t` |
| `float` | `double` |
| `float32` | `float`, as it is: a Coil `float32` holds exactly what C does |
| `bool` | `bool` |
| `string` | `const char *` (NUL-terminated UTF-8; C must not keep the pointer) |
| `int8` … `uint64` | the fixed-size integer types (an `int` in Coil: an argument is cut to the C type, a result widened back) |
| `ptr` | `void *`; a `Vec<int>` or `Vec<float>` given to one is C's `int64_t *` or `double *`, its elements themselves |
| `ptr<int32>`, `ptr<Point>`, `ptr<ptr<uint8>>`, … | `int32_t *`, `Point *`, `uint8_t **`, …: a C pointer to that type (see [Typed pointers](#typed-pointers)) |
| `Vec<float32>` | `float *` (its elements themselves, see [Buffers](#buffers)) |
| `Vec<int32>`, `Vec<uint16>`, … (any sized integer but `byte`) | `int32_t *`, `uint16_t *`, …: a packed C array, C's changes copied back |
| `readonly Vec<uint32>`, … | `const uint32_t *`, nothing copied back |
| `readonly Vec<string>` | `const char *const *`, each string NUL-terminated for the call |
| `extern fn(int32 a) -> int32` | a C function pointer, called directly (see [C function pointers](#c-function-pointers)) |
| `Bytes` (from a `Vec<byte>`) | `uint8_t *` that C may write into |
| `ConstBytes` (from a `string` or `Vec<byte>`) | read-only `const uint8_t *`, no NUL |
| `fn(int x) -> int` | a C function pointer that calls back into Coil (see below) |
| `extern struct Point { x: int32, y: int32 };` | a C struct passed by value |
| `extern struct Mat4 { m: [float32; 16] };` | a C struct with an array field (`float m[16]`) |
| `Vec<Point>` (of an `extern struct`) | `Point *`, a packed C array of the structs (see [Arrays of structs](#arrays-of-structs)) |
| `readonly Point` | `const Point *` (see [Structs by pointer](#structs-by-pointer)) |
| `mut Point` | `Point *` that C fills or changes |
| `readonly Vec<Point>` | `const Point *`, a packed C array C only reads |

A function without `->` returns nothing (`void`). A C function that takes a
variable number of arguments is declared with a trailing `...`:
`fn sum_n(int n, ...) -> int;`. Each argument after the declared ones is
passed with C's default promotions: an `int` as `int64_t`, a `float` (or
`float32`) as `double`, a `bool` as `int`, a `string` as `const char *` (a struct cannot be
one), so the C side reads them with `va_arg(args, int64_t)`,
`va_arg(args, double)`, `va_arg(args, int)` and `va_arg(args, const char *)`.
Strings returned from C are copied into a
Coil string straight away, so C must return memory that is still valid at
that moment (not a pointer to a local array).

Some C functions return a string the caller must free, one made with
`malloc` for example. Mark such a declaration `#[owned]`: the string is
copied into a Coil string and then freed with C's `free`. When the library
has its own function for freeing its strings, name it with
`#[owned(free = "...")]` and declare it in the same block, taking a `ptr`:

```c
char *describe(int64_t n);  /* the caller frees the result with geom_free */
void geom_free(void *p);
```

```coil ignore
extern "geom" {
    #[owned(free = "geom_free")]
    fn describe(int n) -> string;
    fn geom_free(ptr p);
}
```

Use the library's own function whenever it has one: on Windows, a library
may allocate with a different C runtime from the one `free` belongs to.

## Buffers

C reads and writes a buffer through a pointer and a length. A `Vec<byte>`
goes to a `Bytes` (or `ConstBytes`) parameter and a `Vec<int>` or
`Vec<float>` to a `ptr`. Either way, C gets the vector's own elements, not a
copy, so what C writes is in the vector when the call returns. C must not
keep the pointer after the call.

For a C `float *`, such as vertex data or audio samples, declare the
parameter as `Vec<float32>`. A `Vec<float32>` keeps its elements as 32-bit
floats already, so C gets them in place, with no conversion, and what C
writes is in the vector when the call returns:

```c
void scale_floats(float *xs, int64_t n, float k);
```

```coil ignore
extern "audio" {
    fn scale_floats(Vec<float32> xs, int n, float32 k);
}

fn main() {
    let v: Vec<float32> = [1.5, -2.0, 0.25];
    scale_floats(v, v.len(), 4.0);
    // v[0] is 6.0
}
```

A `Vec` of a sized integer type is a C array of that type: `Vec<uint32>` is
a `uint32_t *`, `Vec<int16>` an `int16_t *`. Each element is cut to the C
type for the call, and what C writes comes back widened, as a sized integer
argument does. Declare it `readonly Vec<uint32>` (`const uint32_t *`) when C
only reads it, and nothing is copied back:

```c
int64_t checksum(const uint32_t *words, int64_t n);
void negate(int16_t *xs, int64_t n);
```

```coil ignore
extern "audio" {
    fn checksum(readonly Vec<uint32> words, int n) -> int;
    fn negate(Vec<int16> xs, int n);
}

fn main() {
    let xs = [5, -6, 7];
    negate(xs, xs.len());
    // xs is [-5, 6, -7]
}
```

`Float32Buf` from `ffi::types` is the same storage behind a `Bytes`
parameter (`buf.bytes()`), for a C API that takes the floats as raw bytes.
`Float32Buf::new(n)` makes `n` zeros. `get(i)` and `set(i, v)` read and
write one element as a `float32`, and `to_vec()` copies all of them out.

## Callbacks

A C function that takes a function pointer gets a parameter of function
type. Pass it the name of a top-level Coil function, and C calls it like
any other function pointer:

```c
typedef int64_t (*int64_fn_int64)(int64_t);
int64_t apply_cb(int64_fn_int64 cb, int64_t x) { return cb(x); }
```

```coil ignore
use io::sync::{println};
use string::{format};

extern "sum" {
    fn apply_cb(fn(int x) -> int cb, int x) -> int;
}

fn doubler(int x) -> int {
    return x * 2;
}

fn main() {
    let _ = println(format("%i", apply_cb(doubler, 21))); // 42
}
```

A callback takes up to eight `int`, `float`, `float32`, `bool`, `ptr` or
`string` parameters and returns an `int`, `float`, `float32`, `bool`, `ptr`
or nothing; a C string argument arrives as a Coil string, and a C `float`
(`float32`) as a `float`. The Coil function itself takes and returns
`float` where the C signature says `float32`. C may keep the pointer and call it
later, during another call into the library. The argument must name a
function: a closure or a local that holds a function has no C entry of its
own (E0403), unless the C function takes a userdata pointer, as below.

Most C APIs that take a callback also take a `void *` userdata, which they
pass back to the callback on every call. Declare that parameter `userdata`,
in the function and in the callback. Coil code does not pass it: the
callback parameter then takes any function, a closure too, and the
compiler passes the closure as the userdata:

```c
typedef int64_t (*visit_fn)(int64_t x, void *ud);
int64_t sum_with(visit_fn cb, void *ud, int64_t n);  /* sums cb(1..n, ud) */
```

```coil ignore
extern "sum" {
    fn sum_with(fn(int x, userdata ud) -> int cb, userdata ud, int n) -> int;
}

fn main() {
    let k = 10;
    let total = sum_with(fn (int x) use (k) => x + k, 3); // 36
}
```

If C keeps the callback to call later, keep the closure alive in Coil for
as long as C may call it, in a variable you still use, a field or a
`static`. Once Coil no longer holds it, C's pointer to it is no longer
valid. A panic inside a callback ends the program the same way as a
panic in the code that called C.

C may also call a callback on a thread it started itself, such as a
library's worker pool or an audio thread. That works for a named function.
The thread gets a Coil runtime of its own the first time it calls in, and
keeps it for later calls. It has its own heap, and it starts with copies of
your `static`s and `const`s as they were when your program first called a
function that takes a callback. Writes there stay on that thread. A closure
cannot be called this way, because it lives on the heap of the thread that
created it, so the program stops with a message instead. A panic in such a
callback ends the program, since no Coil call is waiting below it.

## One C function, two declarations

`#[symbol("C_name")]` binds a declaration to a C function under another Coil
name. That lets you declare one C function twice with different Coil types,
for example once taking a raw address and once taking a Coil callback:

```coil ignore
extern "sum" {
    fn sum_array(Vec<int> xs, int n) -> int;
    #[symbol("sum")]
    fn add(int a, int b) -> int;
}
```

## Structs by value

An `extern struct` declares a C struct's layout. In Coil, a value of it is a
record with the same fields: build one with a record literal and read its
fields with `.name`. A field that holds another struct is a nested record.

```c
typedef struct { double x; double y; } Vec2;
Vec2 vec2_add(Vec2 a, Vec2 b);
```

```coil ignore
use io::sync::{println};
use string::{format};

extern struct Vec2 {
    x: float,
    y: float,
};

extern "geom" {
    fn vec2_add(Vec2 a, Vec2 b) -> Vec2;
}

fn main() {
    let v = vec2_add({ x: 1.5, y: 2.0 }, { x: 0.5, y: 1.0 });
    let _ = println(format("%f %f", v.x, v.y)); // 2.0 3.0
}
```

The struct travels the way the platform's C calling convention says, in
registers or in memory, so the C side needs nothing special. A struct
returned from C is a new record that Coil owns.

The struct's name is also the type of its record in Coil code, so a function
can take or return one: `fn heavier(Body b, int by) -> Body`.

A field that is a fixed-size C array is written `[T; N]`, where `T` is a
number type or `bool` and `N` is from 1 to 2047. In Coil the field holds an
array of `N` elements:

```c
typedef struct { float m[16]; } Mat4;
float mat4_trace(Mat4 a);
```

```coil ignore
extern struct Mat4 {
    m: [float32; 16],
};

extern "geom" {
    fn mat4_trace(Mat4 a) -> float32;
}
```

Pass `{ m: [1.0, 0.0, …] }` with all 16 elements, and read `a.m[5]` on a
returned one.

## Arrays of structs

A parameter typed `Vec<S>`, with `S` an `extern struct`, is a C `S *`: the
call lays the records out one after another in the struct's C layout, as a
C array `S[n]`, and passes its address. Pass the count as another argument,
as C APIs take it. When C writes into the array, the elements it changed come
back into the `Vec` after the call.

```c
typedef struct { int32_t x; int32_t y; } Point;
int64_t points_sum(const Point *p, int64_t n);
void points_shift(Point *p, int64_t n, int32_t dx);
```

```coil ignore
use io::sync::{println};
use string::{format};

extern struct Point {
    x: int32,
    y: int32,
};

extern "geom" {
    fn points_sum(Vec<Point> p, int n) -> int;
    fn points_shift(Vec<Point> p, int n, int32 dx);
}

fn main() {
    let ps: Vec<Point> = [{ x: 1, y: 2 }, { x: 3, y: 4 }];
    points_shift(ps, ps.len(), 10);
    let _ = println(format("%i %i", ps[0].x, points_sum(ps, ps.len()))); // 11 30
}
```

The array is a copy made for the call: C must not keep its pointer. A result
cannot be an array of structs. Declare the parameter `readonly Vec<S>` when C
only reads the array (`const S *`): nothing is copied back after the call.

## Structs by pointer

Most large C APIs take structs by pointer: `const S *` for one they read, and
`S *` for one they fill in. Write the parameter `readonly S` for the first and
`mut S` for the second. A `mut` parameter's argument is written `mut place`,
so the call shows which variable C changes. After the call, C's bytes go back
into that record's fields.

```c
typedef struct { uint32_t width; uint32_t height; float scale; } Info;
void info_fill(Info *out);
uint64_t info_area(const Info *in);
```

```coil ignore
use io::sync::{println};
use string::{format};

extern struct Info {
    width: uint32,
    height: uint32,
    scale: float32,
};

extern "geom" {
    fn info_fill(mut Info out);
    fn info_area(readonly Info info) -> uint64;
}

fn main() {
    let info: Info = { width: 0, height: 0, scale: 0.0 };
    info_fill(mut info);
    let _ = println(format("%i %i", info.width, info_area(info)));
}
```

Records are shared by reference, so another name for the same record sees the
new values too, as it would after `info.width = 640`. The argument must be a
variable, a field or an element: a temporary record would lose what C writes.
A struct result stays by value (`-> Info`).

## Pointer fields

C structs that describe work for a call often point at more data: an array
of other structs, a list of names, a buffer of code. Declare such a field
`readonly`, with the type of the data, and fill it with the coil value. For
the length of the call, C gets a pointer to a copy the call makes, in the C
layout:

| Field | C field |
|-------|---------|
| `readonly S` | `const S *` |
| `readonly Vec<S>` | `const S *`, the structs packed |
| `readonly Vec<uint32>`, … | `const uint32_t *`, … |
| `readonly Vec<byte>` | `const uint8_t *` |
| `readonly Vec<float32>` | `const float *` |
| `readonly Vec<string>` | `const char *const *` |

An empty `Vec` is `NULL`, so a field that may point at nothing is a
`readonly Vec<S>` of none or one struct. Such data lives only until the call
returns: C must not keep the pointer.

```c
typedef struct { const char *const *names; int64_t count; const uint32_t *code; int64_t words; } Setup;
int64_t setup_run(const Setup *s);
```

```coil ignore
extern struct Setup {
    names: readonly Vec<string>,
    count: int,
    code: readonly Vec<uint32>,
    words: int,
};

extern "engine" {
    fn setup_run(readonly Setup s) -> int;
}

fn main() {
    let names: Vec<string> = ["main", "lights"];
    let code: Vec<int> = [119734787, 65536];
    let _ = setup_run({ names: names, count: names.len(), code: code, words: code.len() });
}
```

The struct can go by value, by pointer or in a `readonly Vec` too. A `mut`
argument writes back its other fields and leaves the lent ones as they were.
A struct with such fields cannot be a result, and a `Vec` of them must be
`readonly`. A field that holds an address C gave you is a `ptr`, or a
`ptr<T>` when you know what it points at.

## Typed pointers

`ptr` is C's `void *`. When C hands you a pointer to something you know,
write the type it points at: `ptr<T>`, where `T` is a sized integer, `int`,
`float`, `float32`, `bool`, `byte`, an `extern struct`, `ptr` or another
`ptr<T>`. A `ptr<T>` passes exactly as a `ptr` does; the difference is in
Coil, where a `ptr<int32>` goes only where a `ptr<int32>` is expected, so a
pointer cannot reach the wrong function by mistake.

```c
typedef struct Node { int32_t value; struct Node *next; } Node;
Node *list_head(void);
void list_free(void *p);
```

```coil ignore
extern struct Node {
    value: int32,
    next: ptr<Node>,
};

extern "list" {
    fn list_head() -> ptr<Node>;
    fn list_free(ptr p);
}

fn main() {
    let head = list_head();
    list_free(head as ptr);
}
```

A struct field can point at its own struct, as `next` does. `as` turns a
`ptr<T>` into a `ptr` and a `ptr` into any `ptr<T>`; two typed pointers
convert only through `ptr` (`p as ptr as ptr<uint8>`), as in C.

### Reading and writing through a pointer

| Call | C |
|------|---|
| `p.read()` | `*p`: an `int` for a sized integer, `float`, `float32`, `bool`, `byte`, a pointer, or a struct's record |
| `p.write(v)` | `*p = v`, cut to the C type's width |
| `p.at(i)` | `p + i`, counted in elements |
| `p.is_null()` | `p == NULL` |
| `ptr::null() as ptr<T>` | `(T *)NULL` |

```c
int32_t *counter(void);
Node *list_head(void);
```

```coil ignore
extern "list" {
    fn counter() -> ptr<int32>;
    fn list_head() -> ptr<Node>;
}

fn main() {
    let count = counter();
    count.write(count.read() + 1);

    let node = list_head();
    let total = 0;
    while !node.is_null() {
        let n = node.read();
        total += n.value;
        node = n.next;
    }
}
```

A struct is read and written field by field, in the target's layout, so
its fields must be numbers, bools, pointers or structs of those. Read a
`char *` field as a `ptr<byte>`. Nothing checks a pointer: like `*p` in C,
reading through a dangling or wrong one is undefined, so `read`, `write` and
`at` need the grant that `extern` blocks take (`--allow-libc` or an
`--allow-dload`) or `--allow-memory`. Pointer fields take the target's
size, 4 bytes on wasm32 and 8 on 64-bit targets, as C lays them out.

### Out-parameters

Many C functions return extra results through a pointer you pass in:
`SDL_GetWindowSize(win, &w, &h)`, `frexp(x, &exp)`. `ffi::out()` gives you
the cell to pass. Its type comes from where it goes, so write the pointer's
type on the `let`:

```c
double frexp(double x, int *exp);
```

```coil ignore
extern "c" {
    fn frexp(float x, ptr<int32> exp) -> float;
}

fn exponent(float x) -> int {
    let e: ptr<int32> = ffi::out();
    let _ = frexp(x, e);
    return e.read();
}
```

The cell holds whatever the `ptr<T>` points at: a sized integer, `float`,
`float32`, `bool`, a pointer or an `extern struct`. It starts at zero and
lives like a C local whose address you take. It is freed when the function
returns, so don't keep the pointer past that. A loop gets the same cell each
time round, set back to zero. Without the type (`let e = ffi::out();`) it
is error E0119. Like `read`, it needs the grant `extern` blocks take.

## C function pointers

Some C APIs hand out the functions themselves: a loader returns a pointer
for each name you ask for (`vkGetDeviceProcAddr`, `SDL_GL_GetProcAddress`).
Write the pointer's type as `extern fn(...)`, with the parameter types as in
an `extern` block and no `->` for a `void` one. Name it with `type`, cast the
`ptr` to it with `as`, and call it like a function:

```c
typedef int64_t (*add3_fn)(int64_t a, int32_t b, int32_t c);
void *lookup(const char *name);
```

```coil ignore
type Add3 = extern fn(int a, int32 b, int32 c) -> int;
type Done = extern fn();

extern "plugin" {
    fn lookup(string name) -> ptr;
}

fn main() {
    let add = lookup("add3") as Add3;
    let done = lookup("done") as Done;
    let _ = add(40, 1, 1); // 42
    done();
}
```

An `extern` result can be typed as the pointer type too (`fn find(string
name) -> Add3;`), so no cast is needed. Native code calls the address
directly, as it calls an `extern` function. A call passes every argument: a
C function cannot be applied in part, and its parameters cannot be callbacks
or `mut`. Calling a pointer that is not a function of that signature is
undefined, as it is in C.

## Loading at run time

`extern` fixes the library and functions when the program compiles. To
choose them while the program runs, for example for plugins, use the
[coil-ffi](https://github.com/ardax-corp/coil-ffi) package. `Library::open`
takes the library's path and its sha256, `function` looks up a symbol with a
signature, and `call` takes the arguments as a list. Each step can fail and
returns a `Result`:

```coil ignore
use io::sync::{println};
use coil_ffi::{Arg, FfiError, Library, Type};

fn add_via_plugin(string path, string sha256) -> Result<int, FfiError> {
    let lib = Library::open(path, sha256)?;
    let add = lib.function("add", Vec::from([Type::Int, Type::Int]), Type::Int)?;
    let v = add.call(Vec::from([Arg::Int(40), Arg::Int(2)]))?;
    return v.int();
}

fn main() {
    let sha = "…"; // sha256sum libgeom.so
    println((add_via_plugin("./libgeom.so", sha) ?? -1).show())?;
}
```

Output:

```text
42
```

Every library coil-ffi opens is pinned by its hash, so a different file
never loads. A call through coil-ffi checks its arguments against the
signature you gave and costs more than an `extern` call; prefer `extern`
whenever the library is known when the program is written.

## Shipping

`coil package` builds a single executable, but shared libraries are not
embedded in it. Ship `libgeom.so` next to the executable or in `./lib`. On
Linux the executable links it by name, so the system's loader finds it
there (or on the system's library path) and the program does not start
without it; elsewhere it opens at start and may also sit in the natives
cache `~/.coil/natives` (see
[Native code](/docs/language/native-code#shared-libraries)). `--check-native` makes
`coil package` verify the libraries it needs are present. spool's
`[[ffi.native]]` entries and `spool download` automate this for packages
that use native code.

## Henry's challenges

> [!henry]
> The last chamber, and the deepest water: C runs outside Coil's checks.
> Work with `geom.c` from this chapter, and rebuild the library after
> every change to it.

1. Add `int64_t triple(int64_t x)` to `geom.c` and call it through the
   `extern` block.

   > [!hint]
   > The new function is only in the library once you run the `cc`
   > command again. If you pinned the library with `--dload-pin`, its hash
   > changed too.

2. Write a Coil function `safe_count(string s, string ch) -> Result<int, string>`
   that checks `ch` is one byte long before calling `count_char`, and
   returns an `Err` otherwise. Try it with `"a"` and with `"é"`.

   > [!hint]
   > `len()` counts bytes (chapter 2), so `"é"` has length 2.
   > `count_char` wants the byte as an `int`: `to_bytes(ch)[0] as int`
   > (from `string`, as in chapter 10's streams) gives it to you.

3. Check something: with coil-ffi, look up `add` with three `Type::Int`
   parameters and call it with two arguments. Then look up a function
   `subtract` that the library does not have. Print each `Err`'s
   `message`.

   > [!hint]
   > `match` on the `Result` and read the error's `message`. Notice which
   > mistake can be caught: coil-ffi cannot see C's real signature, only
   > whether what you call fits the signature you gave.

4. Check something: run the `extern` example without `--allow-dload`,
   then with `--allow-dload geom` and a `--dload-pin` of 64 zeros. What
   does each run report?

That is the end of the tutorial. From here, the [reference](/docs/reference)
has a page for every module, type and function, and the
[packages](/packages) page lists libraries to build on.
