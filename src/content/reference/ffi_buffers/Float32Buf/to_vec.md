---
slug: "ffi_buffers/Float32Buf/to_vec"
title: "Float32Buf::to_vec"
description: "The elements."
module: "ffi_buffers"
kind: "method"
name: "to_vec"
parent: "Float32Buf"
signature: "pub fn to_vec() -> Vec<float32>"
import: "use ffi_buffers::{Float32Buf};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/1d196bfe67ac47c237b2f374aee786059c3eb800/compiler/src/prelude/ffi_buffers.coil#L82"
order: 5
---

The elements.

Called on a `Float32Buf` value as `value.to_vec(…)`.

## Returns

`Vec<float32>`

## See also

- [`Float32Buf`](/docs/reference/ffi_buffers/Float32Buf): A buffer of 32-bit C `float`s that C reads and writes as a `float *`.
- [`Float32Buf::new`](/docs/reference/ffi_buffers/Float32Buf/new): A buffer of `n` elements, each `0.0`.
- [`Float32Buf::from`](/docs/reference/ffi_buffers/Float32Buf/from): A buffer of `values`.
- [`Float32Buf::len`](/docs/reference/ffi_buffers/Float32Buf/len): The number of elements.
- [`Float32Buf::get`](/docs/reference/ffi_buffers/Float32Buf/get): Element `i`; panics past the end.
- [`Float32Buf::set`](/docs/reference/ffi_buffers/Float32Buf/set): Store `v` at element `i`; panics past the end.
- [`Float32Buf::bytes`](/docs/reference/ffi_buffers/Float32Buf/bytes): The elements' bytes, for a `Bytes` or `ConstBytes` parameter: the buffer itself, so C's writes land in it.
