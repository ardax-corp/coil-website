---
title: What is NOT a builtin
description: Compiler virtual modules cover systems I/O, threads, env, FFI, and IEEE float math. Collections, text/bytes helpers, decimal parse, path, blocking IO adapters, whole-file…
---

# What is NOT a builtin

Compiler virtual modules cover systems I/O, threads, env, FFI,
and IEEE float math. Collections, text/bytes helpers, decimal parse, path, blocking
IO adapters, whole-file helpers, regex, TLS, crypto, time, and HTTP are **not** built in: they
live in userland packages ([coil-stdlib](https://github.com/ardax-corp/coil-stdlib),
[coil-regex](https://github.com/ardax-corp/coil-regex),
[coil-tls](https://github.com/ardax-corp/coil-tls),
[coil-crypto](https://github.com/ardax-corp/coil-crypto),
[coil-time](https://github.com/ardax-corp/coil-time), …).

Still not a compiler builtin (and not coil-stdlib either):

| Category | Examples | Where to look |
|----------|----------|----------------|
| Raw memory | `alloc`, `free` | [`gc::Root` / `gc::Weak`](/docs/reference/gc) |
| Regex | PCRE2 | [coil-regex](https://github.com/ardax-corp/coil-regex) ([regex](/packages/regex)) |
| TLS | rustls | [coil-tls](https://github.com/ardax-corp/coil-tls) ([tls](/packages/tls)) |
| Crypto | hashes, AEAD, keys | [coil-crypto](https://github.com/ardax-corp/coil-crypto) ([crypto](/packages/crypto)) |
| Time | calendar, monotonic Instant | [coil-time](https://github.com/ardax-corp/coil-time) ([time](/packages/time)) |

Use **`io`** for streams and **FFI** for C libraries, including a host application that runs Coil ([embedding](/docs/language/host-natives)).

---

## Related

- [coil-stdlib docs](https://github.com/ardax-corp/coil-stdlib/blob/main/docs/README.md)
- [io](/docs/reference/io)
- [tls](/packages/tls)
- [time](/packages/time)
- [ffi](/docs/reference/ffi)
- [Embedding Coil](/docs/language/host-natives)
