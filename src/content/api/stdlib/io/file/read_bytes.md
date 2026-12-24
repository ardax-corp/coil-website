---
slug: "stdlib/io/file/read_bytes"
package: "stdlib"
title: "read_bytes"
description: "Reads the whole file at path."
module: "io::file"
kind: "fn"
name: "read_bytes"
signature: "fn read_bytes(string path) -> Result<Vec<byte>, IoError>"
import: "use io::file::{read_bytes};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/0181c4aae53defaa0413aa197f5f6ce87e059b40/src/io/file.coil#L16"
order: 0
---

Reads the whole file at `path`.

Needs `--allow-read`.

## Parameters

| Name | Type |
|------|------|
| `path` | `string` |

## Returns

`Result<Vec<byte>, IoError>`

## Errors

[`io::IoError::NotFound`](/docs/reference/io/IoError#variant-notfound) when the file does not exist, `PermissionDenied` when it cannot be opened.

## See also

- [`io::IoError`](/docs/reference/io/IoError)
- [`write_bytes`](/packages/stdlib/reference/io/file/write_bytes): Replaces the contents of the file at `path` with `buf`, creating it if needed, and returns the number of bytes written.
- [`read_text`](/packages/stdlib/reference/io/file/read_text): Reads the whole file at `path` as UTF-8 text.
- [`write_text`](/packages/stdlib/reference/io/file/write_text): Replaces the contents of the file at `path` with `text`, creating it if needed, and returns the number of bytes written.
- [`append_bytes`](/packages/stdlib/reference/io/file/append_bytes): Appends `buf` to the file at `path`, creating it if needed.
- [`append_text`](/packages/stdlib/reference/io/file/append_text): Appends `text` to the file at `path`, creating it if needed.
