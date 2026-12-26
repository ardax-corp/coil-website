---
slug: "mem/counting/release_word"
title: "release_word"
description: "The runtime's release of word's object, for what a strategy's own release does not free in place: typed 0 loses an owner of any word, 1 takes the last owner of an object word whose count read 1."
module: "mem::counting"
kind: "fn"
name: "release_word"
signature: "fn release_word(int word, int typed)"
import: "use mem::counting::{release_word};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/mem/counting.coil#L21"
order: 2
---

The runtime's release of `word`'s object, for what a strategy's own release does not free in place: `typed` 0 loses an owner of any word, 1 takes the last owner of an object word whose count read 1.

## Parameters

| Name | Type |
|------|------|
| `word` | `int` |
| `typed` | `int` |

## See also

- [`count_shared`](/docs/reference/mem/counting/count_shared): Count an owner of `word`, an object another heap may name, atomically: `dec` 0 gains one, 1 loses one, and a last owner goes back to the heap that made the object.
- [`release_last`](/docs/reference/mem/counting/release_last): Release `word`, whose last owner this was: its words lose their owner and its slot is freed.
- [`release_tree`](/docs/reference/mem/counting/release_tree): Release the young enum `word` names, whose last owner let go, and each enum its words held the last owner of: the strategy's own tree release under native code, the runtime's elsewhere.
- [`counters`](/docs/reference/mem/counting/counters): The address of the running heap's allocation counters (its gate for inline allocation, the bytes and objects it holds), `0` where no heap runs Coil code.
- [`bumps`](/docs/reference/mem/counting/bumps): The address of the running heap's nursery cursors: per young size class, the next free byte, the chunk's end and a list of freed slots.
