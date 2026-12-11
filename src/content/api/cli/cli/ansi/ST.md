---
slug: "cli/cli/ansi/ST"
package: "cli"
title: "ST"
description: "String Terminator, ESC \\, which ends an OSC sequence."
module: "cli::ansi"
kind: "const"
name: "ST"
signature: "const ST = \"\\e\\\\\";"
import: "use cli::ansi::{ST};"
origin: "package"
source: "https://github.com/ardax-corp/coil-cli/blob/5755dcbef3011e222d011175bd1a5d6ddf9cbbe6/src/cli/ansi.coil#L15"
order: 4
---

String Terminator, `ESC \`, which ends an OSC sequence.

## See also

- [`ESC`](/packages/cli/reference/cli/ansi/ESC): The escape character that starts every sequence.
- [`CSI`](/packages/cli/reference/cli/ansi/CSI): Control Sequence Introducer, `ESC [`.
- [`OSC`](/packages/cli/reference/cli/ansi/OSC): Operating System Command introducer, `ESC ]`.
