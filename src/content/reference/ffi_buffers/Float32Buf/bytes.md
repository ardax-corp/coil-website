---
slug: "ffi_buffers/Float32Buf/bytes"
title: "Float32Buf::bytes"
description: "The elements' bytes, for a Bytes or ConstBytes parameter: the buffer itself, so C's writes land in it."
module: "ffi_buffers"
kind: "method"
name: "bytes"
parent: "Float32Buf"
signature: "pub fn bytes() -> Vec<byte>"
import: "use ffi_buffers::{Float32Buf};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/556df92a915bd58d39fe7e4a93775bb352214252/compiler/src/prelude/ffi_buffers.coil#L92"
order: 6
---

The elements' bytes, for a `Bytes` or `ConstBytes` parameter: the buffer itself, so C's writes land in it.

Called on a `Float32Buf` value as `value.bytes(…)`.

## Returns

`Vec<byte>`

## See also

- [`Float32Buf`](/docs/reference/ffi_buffers/Float32Buf): A buffer of 32-bit C `float`s that C reads and writes as a `float *`.
- [`Float32Buf::new`](/docs/reference/ffi_buffers/Float32Buf/new): A buffer of `n` elements, each `0.0`.
- [`Float32Buf::from`](/docs/reference/ffi_buffers/Float32Buf/from): A buffer of `values`.
- [`Float32Buf::len`](/docs/reference/ffi_buffers/Float32Buf/len): The number of elements.
- [`Float32Buf::get`](/docs/reference/ffi_buffers/Float32Buf/get): Element `i`; panics past the end.
- [`Float32Buf::set`](/docs/reference/ffi_buffers/Float32Buf/set): Store `v` at element `i`; panics past the end.
- [`Float32Buf::to_vec`](/docs/reference/ffi_buffers/Float32Buf/to_vec): The elements.
