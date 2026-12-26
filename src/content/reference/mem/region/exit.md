---
slug: "mem/region/exit"
title: "exit"
description: "Close the open region: what its objects hold of the heap's counted objects is released, their payloads are dropped and its chunks go back to the heap."
module: "mem::region"
kind: "fn"
name: "exit"
signature: "fn exit()"
import: "use mem::region::{exit};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/mem/region.coil#L18"
order: 1
---

Close the open region: what its objects hold of the heap's counted objects is released, their payloads are dropped and its chunks go back to the heap.

## See also

- [`enter`](/docs/reference/mem/region/enter): Open a region: from here the objects the region makes are bumped into chunks of its own.
- [`refill`](/docs/reference/mem/region/refill): A slot of size class `class` in a fresh chunk of the open region, counted as `size` bytes and one object: its address, or `0` when no region is open (the object is then allocated in the heap).
