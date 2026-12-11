---
slug: "stdlib/text/Text/lines"
package: "stdlib"
title: "Text::lines"
description: "Steps over the lines of s, split at each LF, dropping one CR before it (so CRLF works too)."
module: "text"
kind: "method"
name: "lines"
parent: "Text"
signature: "fn lines(T s) -> Lines"
import: "use text::{Text};"
origin: "stdlib"
source: "https://github.com/ardax-corp/coil-stdlib/blob/cff44bb0c41ef887bbc5b4d15974e0e9642a5042/src/text.coil#L909"
order: 11
---

Steps over the lines of `s`, split at each LF, dropping one CR before it (so CRLF works too).

A final LF ends the last line rather than starting an empty one, so
`"a\nb\n"` and `"a\nb"` both give two lines, and `""` gives none.
The lines come one at a time ([[`Lines`](/packages/stdlib/reference/text/Lines)]); `.to_vec()` collects them.

## Parameters

| Name | Type |
|------|------|
| `s` | `T` |

## Returns

`Lines`

## See also

- [`text::Lines`](/packages/stdlib/reference/text/Lines)
- [`Text`](/packages/stdlib/reference/text/Text): String methods on `string`: trimming, case mapping, padding, line splitting, repeating and byte slicing.
- [`Text::trim`](/packages/stdlib/reference/text/Text/trim): Returns `s` without leading and trailing ASCII whitespace (space, tab, CR, LF).
- [`Text::trim_start`](/packages/stdlib/reference/text/Text/trim_start): Returns `s` without leading ASCII whitespace (space, tab, CR, LF).
- [`Text::trim_end`](/packages/stdlib/reference/text/Text/trim_end): Returns `s` without trailing ASCII whitespace (space, tab, CR, LF).
- [`Text::to_lower`](/packages/stdlib/reference/text/Text/to_lower): Returns `s` in lower case: ASCII, Latin (Latin-1, Extended-A and Additional), Greek, Cyrillic and Armenian letters; other characters are unchanged.
- [`Text::to_upper`](/packages/stdlib/reference/text/Text/to_upper): Returns `s` in upper case, for the scripts [`Text::to_lower`] covers; other characters are unchanged.
- [`Text::chars`](/packages/stdlib/reference/text/Text/chars): Returns the characters of `s`, each as its own string.
