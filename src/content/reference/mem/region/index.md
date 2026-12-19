---
slug: "mem/region/index"
title: "mem::region"
description: "The mem::region module."
module: "mem::region"
kind: "module"
name: "mem::region"
origin: "builtin"
auto: false
order: 9
---

Built into the compiler.

Import what you use (`use path::*` is not allowed):

```coil
use mem::region::{enter, exit};
```

## Functions

| Name | Description |
|------|-------------|
| [`enter`](/docs/reference/mem/region/enter) | Open a region: from here the objects the region makes are bumped into chunks of its own. |
| [`exit`](/docs/reference/mem/region/exit) | Close the open region: what its objects hold of the heap's counted objects is released, their payloads are dropped and its chunks go back to the heap. |
| [`refill`](/docs/reference/mem/region/refill) | A slot of size class `class` in a fresh chunk of the open region, counted as `size` bytes and one object: its address, or `0` when no region is open (the object is then allocated in the heap). |
