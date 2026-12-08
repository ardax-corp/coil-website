---
slug: "ffi_buffers/Float32Buf/set"
title: "Float32Buf::set"
description: "Store v at element i; panics past the end."
module: "ffi_buffers"
kind: "method"
name: "set"
parent: "Float32Buf"
signature: "pub fn set(int i, float32 v)"
import: "use ffi_buffers::{Float32Buf};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/bc203fe14fccbbbd86dbf6be2f0a143419bead07/compiler/src/prelude/ffi_buffers.coil#L72"
order: 4
---

Store `v` at element `i`; panics past the end.

Called on a `Float32Buf` value as `value.set(…)`.

## Parameters

| Name | Type |
|------|------|
| `i` | `int` |
| `v` | `float32` |

## See also

- [`Float32Buf`](/docs/reference/ffi_buffers/Float32Buf): A buffer of 32-bit C `float`s that C reads and writes as a `float *`.
- [`Float32Buf::new`](/docs/reference/ffi_buffers/Float32Buf/new): A buffer of `n` elements, each `0.0`.
- [`Float32Buf::from`](/docs/reference/ffi_buffers/Float32Buf/from): A buffer of `values`.
- [`Float32Buf::len`](/docs/reference/ffi_buffers/Float32Buf/len): The number of elements.
- [`Float32Buf::get`](/docs/reference/ffi_buffers/Float32Buf/get): Element `i`; panics past the end.
- [`Float32Buf::to_vec`](/docs/reference/ffi_buffers/Float32Buf/to_vec): The elements.
- [`Float32Buf::bytes`](/docs/reference/ffi_buffers/Float32Buf/bytes): The elements' bytes, for a `Bytes` or `ConstBytes` parameter: the buffer itself, so C's writes land in it.
