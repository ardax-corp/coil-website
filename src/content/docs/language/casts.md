---
title: "Primitive casts (`expr as T`)"
description: "Conversions between int and each of float, float32, byte and bool, and between float and float32 (wrapping/truncation for non-literal values). Semantics match Rust for runtime casts:"
---

# Primitive casts (`expr as T`)

Conversions between `int` and each of `float`, `float32`, `byte` and `bool`, and between `float` and `float32` (wrapping/truncation for non-literal values). Semantics match Rust for runtime casts. There is no direct `byte`/`float`, `byte`/`bool`, `bool`/`float`, `bool`/`byte` or `float`/`byte` cast, and `float32` has none to or from `byte` or `bool`: go through `int` (`b as int as float`). Such a cast is `E0102`.

| from \ to | `int` | `float` | `byte` | `bool` |
|---|---|---|---|---|
| `int` | same | converts (`300` → `300.0`) | low 8 bits (`300` → `44`, `-1` → `255`) | `x != 0` |
| `float` | truncates toward zero | same | `E0102` | `E0102` |
| `byte` | widens | `E0102` | same | `E0102` |
| `bool` | `true` → `1`, `false` → `0` | `E0102` | `E0102` | same |

`float` and `float32` also convert to and from `int`, and to each other (below).


- `float as int` truncates toward zero (not `round`/`floor`) and saturates at the `int` range: `NaN` → `0`, `1e30` → `9223372036854775807`, `-inf` → `-9223372036854775808`.
- `float as float32` (and `int as float32`) rounds to the nearest single, halfway cases to even; a value past the largest single becomes an infinity. `float32 as float` is exact. `float32 as int` truncates toward zero like `float as int`.
- Non-literal `int as byte` keeps the low 8 bits (`let n = 257; n as byte` → `1`; negatives wrap the same way, e.g. `-1 as byte` when the operand is a variable).
- A **literal** `int as byte` outside `0..=255` is a compile-time type error (same message as a byte literal out of range).

Examples: `n as byte`, `f as int`, `flag as bool` (an `int` flag), `"/" as byte`. The same matrix is available via `Into` (`n.into()` when the target type is known). A target that is not `int`, `float`, `float32`, `byte`, `bool` or a byte array `[byte; N]` (`string`, say) is `E0102`. See `examples/casts.coil`.

`as` is a Pratt **postfix** operator (see [Operators](/docs/language/operators)): it binds tighter than arithmetic and assignment, so `c = m as byte` means `c = (m as byte)`, and `1 + 2 as float` means `1 + (2 as float)`.

A **string literal** whose UTF-8 encoding is exactly one byte coerces to `byte` under an expected `byte` (or via `"/" as byte`). Escapes like `"\n"` and `"\""` work; multi-byte literals are a type error for `byte`.

The same literal also coerces to **`Vec<byte>` / `[byte; N]`** (full UTF-8 byte sequence) under an expected byte-buffer type or via `"hi" as Vec<byte>` / `"hi" as [byte; 2]`. Fixed `[byte; N]` requires exactly `N` decoded bytes. Literals rewrite at compile time to `CONST` + `MakeArray` (or the `Vec` path when the expectation is `Vec<byte>`).

A **non-literal** `string` may use `s as [byte]`, which lowers to `string::to_bytes`. Use `to_bytes(s)` for `Vec<byte>` (a `string as Vec<byte>` cast is rejected — it does not UTF-8-encode at runtime). Fixed `[byte; N]` still requires a literal (or call `to_bytes` and check length yourself). `Vec<byte> as string` is not a total cast — keep fallible `from_bytes`.

---

## Related

- [Types](/docs/language/types)
- [Operators](/docs/language/operators)
