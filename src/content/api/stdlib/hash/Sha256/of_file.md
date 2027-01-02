---
slug: "stdlib/hash/Sha256/of_file"
package: "stdlib"
title: "Sha256::of_file"
description: "The hash of the file at path, which is read in pieces. Needs --allow-read."
module: "hash"
kind: "static method"
name: "of_file"
parent: "Sha256"
signature: "pub static fn of_file(string path) -> Result<Sha256, IoError>"
import: "use hash::{Sha256};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/579b776f5235e8fbca1209112ec25abc2758083b/src/hash.coil#L192"
order: 2
---

The hash of the file at `path`, which is read in pieces. Needs `--allow-read`.

## Parameters

| Name | Type |
|------|------|
| `path` | `string` |

## Returns

`Result<Sha256, IoError>`

## Errors

The [`io::IoError`](/docs/reference/io/IoError) of opening or reading the file.

## Examples

```coil
use hash::{Sha256};
use io::sync::{println};

fn main() {
    let h = Sha256::of_file("coil.tar.gz")?;
    println(h.hex())?;
}
```

## See also

- [`io::IoError`](/docs/reference/io/IoError)
- [`Sha256`](/packages/stdlib/reference/hash/Sha256): A SHA-256 (FIPS 180-4) of the data given to it so far.
- [`Sha256::new`](/packages/stdlib/reference/hash/Sha256/new): The hash of nothing yet.
- [`Sha256::of`](/packages/stdlib/reference/hash/Sha256/of): The hash of `data`.
- [`Sha256::update`](/packages/stdlib/reference/hash/Sha256/update): Adds `data`.
- [`Sha256::update_range`](/packages/stdlib/reference/hash/Sha256/update_range): Adds the bytes of `data` from `start` up to and without `end`, such as the filled part of a read buffer.
- [`Sha256::update_from`](/packages/stdlib/reference/hash/Sha256/update_from): Adds everything that `r` has until its end, and returns how many bytes that was.
- [`Sha256::digest`](/packages/stdlib/reference/hash/Sha256/digest): The hash as 32 bytes.
