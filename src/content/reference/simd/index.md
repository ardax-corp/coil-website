---
slug: "simd/index"
title: "simd"
description: "The simd module."
module: "simd"
kind: "module"
name: "simd"
origin: "embedded"
auto: false
order: 31
---

Written in Coil and shipped inside the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use simd::{F64x2, add2};
```

## Type aliases

| Name | Description |
|------|-------------|
| [`F64x2`](/docs/reference/simd/F64x2) | Two double-precision lanes, in tuple order. |
| [`F64x4`](/docs/reference/simd/F64x4) | 4 float lanes in tuple order (256 logical bits). |
| [`F64x8`](/docs/reference/simd/F64x8) | 8 float lanes in tuple order (512 logical bits). |
| [`I64x2`](/docs/reference/simd/I64x2) | 2 int lanes in tuple order (128 logical bits). |
| [`I64x4`](/docs/reference/simd/I64x4) | 4 int lanes in tuple order (256 logical bits). |
| [`I64x8`](/docs/reference/simd/I64x8) | 8 int lanes in tuple order (512 logical bits). |
| [`I8x16`](/docs/reference/simd/I8x16) | Packed 8-bit lanes. |
| [`I16x8`](/docs/reference/simd/I16x8) | Packed 16-bit lanes. |
| [`I32x4`](/docs/reference/simd/I32x4) | Packed 32-bit lanes. |

## Functions

| Name | Description |
|------|-------------|
| [`add2`](/docs/reference/simd/add2) | Add corresponding lanes, returning (a0 + b0, a1 + b1). |
| [`sub2`](/docs/reference/simd/sub2) | Subtract corresponding lanes, returning (a0 - b0, a1 - b1). |
| [`mul2`](/docs/reference/simd/mul2) | Multiply corresponding lanes, returning (a0 * b0, a1 * b1). |
| [`div2`](/docs/reference/simd/div2) | Divide corresponding lanes, returning (a0 / b0, a1 / b1). |
| [`add`](/docs/reference/simd/add) | Compute a[i] + b[i] in a fresh vector. |
| [`sub`](/docs/reference/simd/sub) | Compute a[i] - b[i] in a fresh vector. |
| [`mul`](/docs/reference/simd/mul) | Compute a[i] * b[i] in a fresh vector. |
| [`div`](/docs/reference/simd/div) | Compute a[i] / b[i] in a fresh vector. |
| [`iadd2`](/docs/reference/simd/iadd2) | Add corresponding lanes modulo 2^64. |
| [`isub2`](/docs/reference/simd/isub2) | Subtract corresponding lanes modulo 2^64. |
| [`imul2`](/docs/reference/simd/imul2) | Multiply corresponding lanes modulo 2^64. |
| [`iand2`](/docs/reference/simd/iand2) | Bitwise AND on corresponding lanes. |
| [`ior2`](/docs/reference/simd/ior2) | Bitwise OR on corresponding lanes. |
| [`ixor2`](/docs/reference/simd/ixor2) | Bitwise XOR on corresponding lanes. |
| [`splat32`](/docs/reference/simd/splat32) | Broadcast the low 32 bits to four packed lanes in two words. |
| [`add4`](/docs/reference/simd/add4) | Apply add2 to each consecutive lane pair. |
| [`sub4`](/docs/reference/simd/sub4) | Apply sub2 to each consecutive lane pair. |
| [`mul4`](/docs/reference/simd/mul4) | Apply mul2 to each consecutive lane pair. |
| [`div4`](/docs/reference/simd/div4) | Apply div2 to each consecutive lane pair. |
| [`add8`](/docs/reference/simd/add8) | Apply add2 to each consecutive lane pair. |
| [`sub8`](/docs/reference/simd/sub8) | Apply sub2 to each consecutive lane pair. |
| [`mul8`](/docs/reference/simd/mul8) | Apply mul2 to each consecutive lane pair. |
| [`div8`](/docs/reference/simd/div8) | Apply div2 to each consecutive lane pair. |
| [`iadd4`](/docs/reference/simd/iadd4) | Apply iadd2 to each consecutive lane pair. |
| [`isub4`](/docs/reference/simd/isub4) | Apply isub2 to each consecutive lane pair. |
| [`imul4`](/docs/reference/simd/imul4) | Apply imul2 to each consecutive lane pair. |
| [`iand4`](/docs/reference/simd/iand4) | Apply iand2 to each consecutive lane pair. |
| [`ior4`](/docs/reference/simd/ior4) | Apply ior2 to each consecutive lane pair. |
| [`ixor4`](/docs/reference/simd/ixor4) | Apply ixor2 to each consecutive lane pair. |
| [`iadd8`](/docs/reference/simd/iadd8) | Apply iadd2 to each consecutive lane pair. |
| [`isub8`](/docs/reference/simd/isub8) | Apply isub2 to each consecutive lane pair. |
| [`imul8`](/docs/reference/simd/imul8) | Apply imul2 to each consecutive lane pair. |
| [`iand8`](/docs/reference/simd/iand8) | Apply iand2 to each consecutive lane pair. |
| [`ior8`](/docs/reference/simd/ior8) | Apply ior2 to each consecutive lane pair. |
| [`ixor8`](/docs/reference/simd/ixor8) | Apply ixor2 to each consecutive lane pair. |
| [`iload2`](/docs/reference/simd/iload2) | Read two adjacent words starting at a word index. |
| [`istore2`](/docs/reference/simd/istore2) | Write both words. |
| [`load2`](/docs/reference/simd/load2) | Read two adjacent doubles starting at an element index. |
| [`store2`](/docs/reference/simd/store2) | Write both doubles. |
| [`load_bytes`](/docs/reference/simd/load_bytes) | Read 16 bytes starting at a byte index, least significant byte first. |
| [`store_bytes`](/docs/reference/simd/store_bytes) | Store a packed vector in 16 consecutive bytes. |
| [`select_bits`](/docs/reference/simd/select_bits) | Select bits from yes where mask is set, otherwise from no. |
| [`any_bits`](/docs/reference/simd/any_bits) | True if any bit is set. |
| [`all_bits`](/docs/reference/simd/all_bits) | True if every bit is set. |
| [`pack8`](/docs/reference/simd/pack8) | Truncate each lane to its low 8 bits. |
| [`unpack8`](/docs/reference/simd/unpack8) | Sign extend each packed lane to int. |
| [`splat8`](/docs/reference/simd/splat8) | Repeat the low 8 bits in every lane. |
| [`add_i8x16`](/docs/reference/simd/add_i8x16) | Lane-wise add modulo 2^8. |
| [`sub_i8x16`](/docs/reference/simd/sub_i8x16) | Lane-wise sub modulo 2^8. |
| [`mul_i8x16`](/docs/reference/simd/mul_i8x16) | Lane-wise mul modulo 2^8. |
| [`eq_i8x16`](/docs/reference/simd/eq_i8x16) | All bits set for each equal lane, zero otherwise. |
| [`lt_i8x16`](/docs/reference/simd/lt_i8x16) | All bits set for each signed less-than lane, zero otherwise. |
| [`ult_i8x16`](/docs/reference/simd/ult_i8x16) | All bits set for each unsigned less-than lane, zero otherwise. |
| [`reverse_i8x16`](/docs/reference/simd/reverse_i8x16) | Reverse lane order across both words. |
| [`zip_low_i8x16`](/docs/reference/simd/zip_low_i8x16) | Interleave the low halves, starting with a. |
| [`zip_high_i8x16`](/docs/reference/simd/zip_high_i8x16) | Interleave the high halves, starting with a. |
| [`sum_i8x16`](/docs/reference/simd/sum_i8x16) | Sum sign-extended lanes, wrapping at 64 bits. |
| [`pack16`](/docs/reference/simd/pack16) | Truncate each lane to its low 16 bits. |
| [`unpack16`](/docs/reference/simd/unpack16) | Sign extend each packed lane to int. |
| [`splat16`](/docs/reference/simd/splat16) | Repeat the low 16 bits in every lane. |
| [`add_i16x8`](/docs/reference/simd/add_i16x8) | Lane-wise add modulo 2^16. |
| [`sub_i16x8`](/docs/reference/simd/sub_i16x8) | Lane-wise sub modulo 2^16. |
| [`mul_i16x8`](/docs/reference/simd/mul_i16x8) | Lane-wise mul modulo 2^16. |
| [`eq_i16x8`](/docs/reference/simd/eq_i16x8) | All bits set for each equal lane, zero otherwise. |
| [`lt_i16x8`](/docs/reference/simd/lt_i16x8) | All bits set for each signed less-than lane, zero otherwise. |
| [`ult_i16x8`](/docs/reference/simd/ult_i16x8) | All bits set for each unsigned less-than lane, zero otherwise. |
| [`reverse_i16x8`](/docs/reference/simd/reverse_i16x8) | Reverse lane order across both words. |
| [`zip_low_i16x8`](/docs/reference/simd/zip_low_i16x8) | Interleave the low halves, starting with a. |
| [`zip_high_i16x8`](/docs/reference/simd/zip_high_i16x8) | Interleave the high halves, starting with a. |
| [`sum_i16x8`](/docs/reference/simd/sum_i16x8) | Sum sign-extended lanes, wrapping at 64 bits. |
| [`pack32`](/docs/reference/simd/pack32) | Truncate each lane to its low 32 bits. |
| [`unpack32`](/docs/reference/simd/unpack32) | Sign extend each packed lane to int. |
| [`add_i32x4`](/docs/reference/simd/add_i32x4) | Lane-wise add modulo 2^32. |
| [`sub_i32x4`](/docs/reference/simd/sub_i32x4) | Lane-wise sub modulo 2^32. |
| [`mul_i32x4`](/docs/reference/simd/mul_i32x4) | Lane-wise mul modulo 2^32. |
| [`eq_i32x4`](/docs/reference/simd/eq_i32x4) | All bits set for each equal lane, zero otherwise. |
| [`lt_i32x4`](/docs/reference/simd/lt_i32x4) | All bits set for each signed less-than lane, zero otherwise. |
| [`ult_i32x4`](/docs/reference/simd/ult_i32x4) | All bits set for each unsigned less-than lane, zero otherwise. |
| [`reverse_i32x4`](/docs/reference/simd/reverse_i32x4) | Reverse lane order across both words. |
| [`zip_low_i32x4`](/docs/reference/simd/zip_low_i32x4) | Interleave the low halves, starting with a. |
| [`zip_high_i32x4`](/docs/reference/simd/zip_high_i32x4) | Interleave the high halves, starting with a. |
| [`sum_i32x4`](/docs/reference/simd/sum_i32x4) | Sum sign-extended lanes, wrapping at 64 bits. |
| [`eq_i64x2`](/docs/reference/simd/eq_i64x2) | All bits set for each equal lane, zero otherwise. |
| [`lt_i64x2`](/docs/reference/simd/lt_i64x2) | All bits set for each signed less-than lane, zero otherwise. |
| [`ult_i64x2`](/docs/reference/simd/ult_i64x2) | All bits set for each unsigned less-than lane, zero otherwise. |
| [`reverse_i64x2`](/docs/reference/simd/reverse_i64x2) | Reverse lane order across both words. |
| [`zip_low_i64x2`](/docs/reference/simd/zip_low_i64x2) | Interleave the low halves, starting with a. |
| [`zip_high_i64x2`](/docs/reference/simd/zip_high_i64x2) | Interleave the high halves, starting with a. |
| [`sum_i64x2`](/docs/reference/simd/sum_i64x2) | Sum sign-extended lanes, wrapping at 64 bits. |
