---
slug: "cli/cli/prompt/SelectOutcome"
package: "cli"
title: "SelectOutcome"
description: "What the caller should do after Select.apply."
module: "cli::prompt"
kind: "enum"
name: "SelectOutcome"
signature: "enum SelectOutcome"
import: "use cli::prompt::{SelectOutcome};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/prompt.coil#L117"
order: 1
---

What the caller should do after [`Select.apply`](/packages/cli/reference/cli/prompt/Select/apply).

## Variants

### `Continue = 0` {#variant-continue}

Keep going: redraw and read the next key.

### `Submit = 1` {#variant-submit}

The choice was accepted; read it with `chosen` or `current`.

### `Cancel = 2` {#variant-cancel}

The choice was abandoned.

## See also

- [`Select::apply`](/packages/cli/reference/cli/prompt/Select/apply)
- [`SelectKey`](/packages/cli/reference/cli/prompt/SelectKey): One action on a `Select` list, applied with `Select.apply`.
