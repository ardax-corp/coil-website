---
slug: "ffi_buffers/Float32Buf"
title: "Float32Buf"
description: "A buffer of 32-bit C floats that C reads and writes as a float *."
module: "ffi_buffers"
kind: "class"
name: "Float32Buf"
signature: "class Float32Buf"
import: "use ffi_buffers::{Float32Buf};"
origin: "embedded"
source: "https://github.com/ardax-corp/coil-lang/blob/3e90ab2216c25b36da2c1bb000eb67fb4054824d/compiler/src/prelude/ffi_buffers.coil#L31"
order: 0
---

A buffer of 32-bit C [`float`](/docs/reference/types/float)s that C reads and writes as a `float *`.

Each element is a [`float`](/docs/reference/types/float) in Coil, rounded to 32 bits when it is
stored. Pass the buffer to C through a `Bytes` parameter (or
`ConstBytes` for one C only reads) as `buf.bytes()` in the call itself:
C gets a pointer to the elements, no copy, and its writes land in the
buffer.

## Associated functions

| Name | Description |
|------|-------------|
| [`new`](/docs/reference/ffi_buffers/Float32Buf/new) | A buffer of `n` elements, each `0.0`. |
| [`from`](/docs/reference/ffi_buffers/Float32Buf/from) | A buffer of `values`, each rounded to a C [`float`](/docs/reference/types/float). |

## Methods

| Name | Description |
|------|-------------|
| [`len`](/docs/reference/ffi_buffers/Float32Buf/len) | The number of elements. |
| [`get`](/docs/reference/ffi_buffers/Float32Buf/get) | Element `i`, widened to a [`float`](/docs/reference/types/float); panics past the end. |
| [`set`](/docs/reference/ffi_buffers/Float32Buf/set) | Store `v`, rounded to a C [`float`](/docs/reference/types/float), at element `i`; panics past the end. |
| [`to_vec`](/docs/reference/ffi_buffers/Float32Buf/to_vec) | The elements, each widened to a [`float`](/docs/reference/types/float). |
| [`bytes`](/docs/reference/ffi_buffers/Float32Buf/bytes) | The elements' bytes, for a `Bytes` or `ConstBytes` parameter: the buffer itself, so C's writes land in it. |

## Examples

```text
use ffi::types::{Bytes, Float32Buf};

extern "audio" {
    fn mix(Bytes samples, int n); // void mix(float *samples, int64_t n)
}

let buf = Float32Buf::new(256);
buf.set(0, 0.5);
mix(buf.bytes(), buf.len());
let first = buf.get(0);
```

## See also

- [`float`](/docs/reference/types/float)
