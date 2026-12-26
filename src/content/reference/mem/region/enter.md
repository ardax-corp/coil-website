---
slug: "mem/region/enter"
title: "enter"
description: "Open a region: from here the objects the region makes are bumped into chunks of its own. A region inside a region keeps the outer one's cursors until it ends."
module: "mem::region"
kind: "fn"
name: "enter"
signature: "fn enter()"
import: "use mem::region::{enter};"
origin: "builtin"
source: "https://github.com/ardax-corp/coil-lang/blob/45b23eba60c59fb54f77df4ecf35be63a0590e71/compiler/src/builtin_docs/mem/region.coil#L13"
order: 0
---

Open a region: from here the objects the region makes are bumped into chunks of its own. A region inside a region keeps the outer one's cursors until it ends.

## See also

- [`exit`](/docs/reference/mem/region/exit): Close the open region: what its objects hold of the heap's counted objects is released, their payloads are dropped and its chunks go back to the heap.
- [`refill`](/docs/reference/mem/region/refill): A slot of size class `class` in a fresh chunk of the open region, counted as `size` bytes and one object: its address, or `0` when no region is open (the object is then allocated in the heap).
