---
slug: "mem/counting/count_shared"
title: "count_shared"
description: "Count an owner of word, an object another heap may name, atomically: dec 0 gains one, 1 loses one, and a last owner goes back to the heap that made the object."
module: "mem::counting"
kind: "fn"
name: "count_shared"
signature: "fn count_shared(int word, int dec)"
import: "use mem::counting::{count_shared};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/6f150218c6802505fb60170fdb097b0ccde8f344/compiler/src/builtin_docs/mem/counting.coil#L12"
order: 0
---

Count an owner of `word`, an object another heap may name, atomically: `dec` 0 gains one, 1 loses one, and a last owner goes back to the heap that made the object.

## Parameters

| Name | Type |
|------|------|
| `word` | `int` |
| `dec` | `int` |

## See also

- [`release_last`](/docs/reference/mem/counting/release_last): Release `word`, whose last owner this was: its words lose their owner and its slot is freed.
- [`release_word`](/docs/reference/mem/counting/release_word): The runtime's release of `word`'s object, for what a strategy's own release does not free in place: `typed` 0 loses an owner of any word, 1 takes the last owner of an object word whose count read 1.
- [`release_tree`](/docs/reference/mem/counting/release_tree): Release the young enum `word` names, whose last owner let go, and each enum its words held the last owner of: the strategy's own tree release under native code, the runtime's elsewhere.
- [`counters`](/docs/reference/mem/counting/counters): The address of the running heap's allocation counters (its gate for inline allocation, the bytes and objects it holds), `0` where no heap runs Coil code.
- [`bumps`](/docs/reference/mem/counting/bumps): The address of the running heap's nursery cursors: per young size class, the next free byte, the chunk's end and a list of freed slots.
