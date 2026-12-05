---
slug: "ffi_buffers/Float32Buf/from"
title: "Float32Buf::from"
description: "A buffer of values, each rounded to a C float."
module: "ffi_buffers"
kind: "static method"
name: "from"
parent: "Float32Buf"
signature: "pub static fn from(Vec<float> values) -> Float32Buf"
import: "use ffi_buffers::{Float32Buf};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/3e90ab2216c25b36da2c1bb000eb67fb4054824d/compiler/src/prelude/ffi_buffers.coil#L49"
order: 1
---

A buffer of `values`, each rounded to a C [`float`](/docs/reference/types/float).

## Parameters

| Name | Type |
|------|------|
| `values` | `Vec<float>` |

## Returns

`Float32Buf`

## See also

- [`float`](/docs/reference/types/float)
- [`Float32Buf`](/docs/reference/ffi_buffers/Float32Buf): A buffer of 32-bit C `float`s that C reads and writes as a `float *`.
- [`Float32Buf::new`](/docs/reference/ffi_buffers/Float32Buf/new): A buffer of `n` elements, each `0.0`.
- [`Float32Buf::len`](/docs/reference/ffi_buffers/Float32Buf/len): The number of elements.
- [`Float32Buf::get`](/docs/reference/ffi_buffers/Float32Buf/get): Element `i`, widened to a `float`; panics past the end.
- [`Float32Buf::set`](/docs/reference/ffi_buffers/Float32Buf/set): Store `v`, rounded to a C `float`, at element `i`; panics past the end.
- [`Float32Buf::to_vec`](/docs/reference/ffi_buffers/Float32Buf/to_vec): The elements, each widened to a `float`.
- [`Float32Buf::bytes`](/docs/reference/ffi_buffers/Float32Buf/bytes): The elements' bytes, for a `Bytes` or `ConstBytes` parameter: the buffer itself, so C's writes land in it.
