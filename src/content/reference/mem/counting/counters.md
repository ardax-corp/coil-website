---
slug: "mem/counting/counters"
title: "counters"
description: "The address of the running heap's allocation counters (its gate for inline allocation, the bytes and objects it holds), 0 where no heap runs Coil code."
module: "mem::counting"
kind: "fn"
name: "counters"
signature: "fn counters() -> int"
import: "use mem::counting::{counters};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/b5f774227e27c89aa3d624fe003830300368b143/compiler/src/builtin_docs/mem/counting.coil#L31"
order: 4
---

The address of the running heap's allocation counters (its gate for inline allocation, the bytes and objects it holds), `0` where no heap runs Coil code.

## Returns

`int`

## See also

- [`count_shared`](/docs/reference/mem/counting/count_shared): Count an owner of `word`, an object another heap may name, atomically: `dec` 0 gains one, 1 loses one, and a last owner goes back to the heap that made the object.
- [`release_last`](/docs/reference/mem/counting/release_last): Release `word`, whose last owner this was: its words lose their owner and its slot is freed.
- [`release_word`](/docs/reference/mem/counting/release_word): The runtime's release of `word`'s object, for what a strategy's own release does not free in place: `typed` 0 loses an owner of any word, 1 takes the last owner of an object word whose count read 1.
- [`release_tree`](/docs/reference/mem/counting/release_tree): Release the young enum `word` names, whose last owner let go, and each enum its words held the last owner of: the strategy's own tree release under native code, the runtime's elsewhere.
- [`bumps`](/docs/reference/mem/counting/bumps): The address of the running heap's nursery cursors: per young size class, the next free byte, the chunk's end and a list of freed slots.
