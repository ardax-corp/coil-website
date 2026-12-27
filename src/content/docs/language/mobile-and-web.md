---
title: "Android, iOS and the browser"
description: "Build a Coil program into an Android app's shared library, an iOS app's static library, or a WebAssembly page that draws on a canvas, from any machine."
---

# Android, iOS and the browser

An app on a phone or a web page is not started like a command: the
platform's own code starts first and loads yours. For these targets
`coil package` builds what that code loads, and the program talks to it
through [`extern fn`s](/docs/language/host-natives) and the embedding API
(`coil_runtime_new` and the rest). Every target here builds from Linux,
macOS or Windows, with no NDK, Xcode or SDK on the build machine; the final
app is put together with the platform's own tools.

| Target | `coil package` writes | The app |
|---|---|---|
| `aarch64-linux-android` (devices), `x86_64-linux-android` (emulator) | `--emit shared`: `libgame.so` | loads it with `System.loadLibrary("game")` |
| `aarch64-apple-ios` (devices), `aarch64-apple-ios-sim` (simulator) | `--emit lib`: `libgame.a` | links it in Xcode |
| `wasm32-unknown-emscripten` | `game.html`, `game.js`, `game.wasm` | a page that runs it on a `<canvas>` |
| `wasm32-wasip1` | `game.wasm` | wasmtime, Node, or a page with a WASI shim |

Each writes a C header (`game.h`) beside the library: a prototype for each
`extern fn` and the embedding API. Like any [cross build](/docs/language/cross-compiling),
the targets that link need their kit: `spool target add aarch64-linux-android`.

## Android

```sh
spool target add aarch64-linux-android
coil package --target aarch64-linux-android --emit shared game.coil \
    -o app/src/main/jniLibs/arm64-v8a/libgame.so
```

The library holds the program and coil's runtime, and exports the program's
`extern fn`s, the embedding API and its `main`. The app opens it with
`System.loadLibrary("game")` and calls in through JNI or a C layer of its
own; a C host can `dlopen` it.

- **Android 9 (API level 28) or later.** Setting a child process's working
  directory needs Android 14 (API 34); below that it fails with `ENOSYS`.
- **16 KB pages.** The library's segments are 16 KB aligned, as Google Play
  requires from 64-bit apps that target Android 15 or later.
- **CPU.** Armv8.0 on devices and x86-64-v2 (SSE4.2, no AVX) on the
  emulator, Android's own baselines. `--target-cpu` picks another.
- **No NDK.** The kit holds stub libraries for what Android's C library
  exports at API 28; the device's own libraries are loaded. Only an
  executable (a test to run under `adb shell`) needs the NDK's clang:
  `CC=$NDK/toolchains/llvm/prebuilt/<host>/bin/aarch64-linux-android28-clang`.
- `--runtime rust` is not built for Android.

### Output and panics

An app's standard output and error go nowhere. When they are `/dev/null`
or closed, which they are in an app, what the program prints goes to
logcat instead, a line per entry with the tag `coil`: output as `INFO`,
standard error and panics as `ERROR`.

```sh
adb logcat -s coil
```

`COIL_LOGCAT=1` sends output to logcat whatever the descriptors are. Under
`adb shell` output shows in the shell, as on Linux.

## iOS

```sh
coil package --target aarch64-apple-ios --emit lib game.coil -o ios/libgame.a
coil package --target aarch64-apple-ios-sim --emit lib game.coil -o sim/libgame.a
mkdir -p ios/include sim/include && mv ios/game.h ios/include && mv sim/game.h sim/include
xcodebuild -create-xcframework \
    -library ios/libgame.a -headers ios/include \
    -library sim/libgame.a -headers sim/include \
    -output Game.xcframework
```

Add `Game.xcframework` to the Xcode project. The app calls
`coil_runtime_new()` once, then the program's `extern fn`s.

- The library is native code on coil's runtime and needs only libSystem,
  which every app has. It runs on iOS 14 or later; Xcode checks that
  against the app's deployment target.
- Any machine builds it with no kit. On Linux or Windows the archive is
  made with `llvm-ar` (beside lld, on `PATH`, or `AR`).
- An iOS app is linked and signed in Xcode, so coil builds no executable or
  shared library for iOS. It may not make executable memory, so `--no-aot`
  is refused too, and it may not start other programs: running a child
  process fails with the system's error.

## The browser

`wasm32-unknown-emscripten` builds a page that runs the program on a
canvas. It needs [emsdk](https://emscripten.org/docs/getting_started/downloads.html)
on `PATH` (emcc links the module) and the target's kit.

```sh
coil package --target wasm32-unknown-emscripten game.coil -o game.html
python3 -m http.server   # then open http://localhost:8000/game.html
```

`game.html` holds a `<canvas id="canvas">` and shows what the program
prints below it; `game.js` loads `game.wasm`, and `node game.js` runs the
same program under Node. Most of the program runs as WebAssembly compiled
from it, and the rest on coil's interpreter inside the module.

### A loop that draws

A browser draws only when the page's code returns to it, so a `while` loop
that draws ends each turn with `task::next_frame()`:

```coil no_run
use task::next_frame;

fn main() {
    let running = true;
    while running {
        // read input, update, draw
        next_frame();
    }
}
```

The page calls into the module once a frame (`requestAnimationFrame`), and
`next_frame` returns at the next one. Tasks and timers carry on between
frames. Everywhere else, natively and under wasmtime, `next_frame` yields
like `task::yield_now` and the loop runs on.

### C libraries and SDL

The program calls C as it does natively: emcc links Emscripten's C library
and what `--link-static` and `--link-arg` name into the module. A
`--link-arg` can name one of Emscripten's ports, such as SDL 3:

```sh
coil package --allow-dload SDL3 --root ../coil-sdl/src \
    --target wasm32-unknown-emscripten --link-arg -sUSE_SDL=3 \
    -o bounce.html ../coil-sdl/examples/web/bounce.coil
```

[coil-sdl](https://github.com/ardax-corp/coil-sdl)'s `examples/web/bounce.coil`
draws a square with SDL's renderer that moves to where you click, and prints
what you type. Each C function the program calls is linked; one an `extern`
block declares and the program never calls is left out.

### Threads in the browser

`--threads` packages the program on a runner built with threads, so
`thread::spawn` jobs and auto-par run on web workers:

```sh
coil package --root ~/coil-stdlib/src --target wasm32-unknown-emscripten \
    --threads -o app.html app.coil
```

A browser gives a page the shared memory this needs only when it is served
cross-origin isolated, with these two headers on the page:

```text
Cross-Origin-Opener-Policy: same-origin
Cross-Origin-Embedder-Policy: require-corp
```

Without them the page prints the headers instead of starting the program.
`main` stays on the page's thread, so `next_frame` and drawing work as
before. Work split into many calls speeds up best: the browser compiles a
function fully only from its next call on, so a thread that spends its whole
run inside one long call runs it slower. C libraries cannot be linked into a
program packaged with `--threads` yet.

### Calling the program from the page

An `extern fn` is `Module._name` in the page's script, callable once the
program has started (and between frames). The types it takes are those of
the next section.

## WebAssembly with WASI

`wasm32-wasip1` builds one `.wasm` for [WASI](https://wasi.dev) hosts:
wasmtime, Node, or a page with a WASI shim. [Native code](/docs/language/native-code#webassembly)
covers how it runs and what WASI cannot do. Two more things it does:

**C libraries.** A program that calls C links it into the module: the C
library (`extern "c"`, `extern "m"`) needs only `--allow-libc`, and any
other library is a static library built for wasm32-wasip1
(`clang --target=wasm32-wasip1`, or the WASI SDK) passed with
`--link-static NAME=libNAME.a`. Packaging links the module again with lld.
Calls, callbacks, structs and [typed pointers](/docs/manual/tutorial/16-ffi#typed-pointers)
work as natively, with 4-byte pointers: an `extern struct` is laid out for
wasm32. A struct after `...` in a variadic call is not supported yet.

**Exports.** A program's `extern fn`s are exports of the module. The host
calls `_start`, which runs `main` and returns, and then calls the exports:

| Coil | WebAssembly | In JavaScript |
|---|---|---|
| `int`, a class handle | `i64` | a `BigInt` |
| `float` | `f64` | a number |
| `bool` | `i32` | 0 or 1 |
| `string`, `ptr`, an `extern struct` | `i32` | an address in the module's memory |

A string argument is a NUL-terminated string in the module's memory: take
room for it with the exported `coil_wasm_alloc(n)` and give it back with
`coil_wasm_free(p, n)`. A string result stays valid until the next call
returns one. A struct result is written through a last `T *out` argument,
as in C. A call after a panic returns 0.

**Threads.** `wasm32-wasip1-threads` builds for hosts that run
[wasi-threads](https://github.com/WebAssembly/wasi-threads), such as
wasmtime with `-W threads=y -S threads=y`: `thread::spawn` jobs and auto-par
run on threads of their own. The host may report one core, so set
`COIL_MAX_WORKER_THREADS` for more auto-par workers. C libraries and
`--runtime coil` are not available on this target yet.

## What none of them do yet

- OS threads on `wasm32-wasip1` and on the browser build without
  `--threads`: `thread::spawn` jobs run on the one thread when something
  waits for them, and auto-par runs sequentially. Tasks work.
- tvOS, watchOS and 32-bit Android.
