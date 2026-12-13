---
title: "`done`"
description: Test whether a coroutine handle has finished.
---

# `done`

Test whether a coroutine handle has finished.

### Syntax

```coil ignore
done(handle_expr)
```

| Argument | Type | Description |
|----------|------|-------------|
| `handle_expr` | `coroutine<Y, S, R>` | Handle from calling a `gen fn` |

### Returns

`bool` — `true` after the coroutine body has returned (or fallen off the end); `false` while still suspended at a `yield` or before the first `resume`.

### Example

```coil
gen fn once() {
    yield 1;
}

fn main() {
    let h = once();
    let item = (resume h).expect_yield();
    let suspended = !done(h);
    let result = (resume h).expect_return();
    let finished = done(h);
}
```

---

## Related

- [Coroutines tutorial](/docs/manual/tutorial/12-generators)
