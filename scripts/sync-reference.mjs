#!/usr/bin/env node
// Generate the API reference from the `///` docs in the Coil sources with
// `coil doc`. What is documented, where each library's pages go and which
// libraries link to which is in scripts/reference/coil-doc.toml; how pages
// look (frontmatter, sections, see-also lists) is the theme in
// scripts/reference/theme/.
//
// Run with `npm run sync:reference`, review the diff and commit it: builds use
// the committed pages and never fetch. By default the repositories are cloned
// at their default branch; point at local checkouts instead with
//   node scripts/sync-reference.mjs --lang ../coil-lang --stdlib ../coil-stdlib --packages ..
// (`--packages DIR` reads coil-json and friends from DIR/coil-json, ...).
//
// `coil` comes from `--coil PATH`, the COIL environment variable or PATH; if
// none of them has `coil doc`, the toolkit of coil-lang's `edge` release is
// downloaded.
//
// Hand-written module introductions live in scripts/reference/intros/<module>.md
// for the language and scripts/reference/packages/<package>/<module>.md for
// the stdlib and packages (module path with `::` as `/`, e.g. `io/fs.md`).

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, symlinkSync } from "node:fs";
import { arch, platform, tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ORG = "ardax-corp";
const ROOT = new URL("..", import.meta.url).pathname;
const CONFIG = join(ROOT, "scripts/reference/coil-doc.toml");
const SOURCES = join(ROOT, ".reference");
const CONTENT = join(ROOT, "src/content");

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i > 0 ? process.argv[i + 1] : undefined;
}

const run = (cmd, args, opts = {}) => execFileSync(cmd, args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"], ...opts }).trim();

let scratch;
const scratchDir = () => (scratch ??= mkdtempSync(join(tmpdir(), "coil-reference-")));

// The repositories the configuration reads: every `repo = "..."`.
const repos = [...readFileSync(CONFIG, "utf8").matchAll(/^repo = "([^"]+)"/gm)].map((m) => m[1]);

// .reference/<repo>: a link to a local checkout, or a fresh shallow clone.
rmSync(SOURCES, { recursive: true, force: true });
mkdirSync(SOURCES, { recursive: true });
const pkgDir = arg("packages");
for (const repo of repos) {
  const local = repo === "coil-lang" ? arg("lang") : repo === "coil-stdlib" ? arg("stdlib") : pkgDir && join(pkgDir, repo);
  const dest = join(SOURCES, repo);
  if (local) symlinkSync(resolve(local), dest, "dir");
  else run("git", ["clone", "--depth=1", `https://github.com/${ORG}/${repo}.git`, dest]);
}

/** A `coil` whose `coil doc` works, or none. */
function usable(bin) {
  try {
    run(bin, ["doc", "--help"]);
    return true;
  } catch {
    return false;
  }
}

function edgeCoil() {
  const os = { linux: "unknown-linux-gnu", darwin: "apple-darwin" }[platform()];
  const cpu = { x64: "x86_64", arm64: "aarch64" }[arch()];
  if (!os || !cpu) throw new Error(`no edge build for ${platform()}/${arch()}: pass --coil`);
  const triple = `${cpu}-${os}`;
  const dir = scratchDir();
  const tar = join(dir, "coil.tar.gz");
  run("curl", ["-fsSL", "-o", tar, `https://github.com/${ORG}/coil-lang/releases/download/edge/coil-${triple}.tar.gz`]);
  run("tar", ["-xzf", tar, "-C", dir]);
  // `coil doc` runs coil-doc, which spool builds and releases.
  const tools = join(dir, "tools.tar.gz");
  run("curl", ["-fsSL", "-o", tools, `https://github.com/${ORG}/spool/releases/download/edge/coil-tools-${triple}.tar.gz`]);
  run("tar", ["-xzf", tools, "-C", join(dir, `coil-${triple}`)]);
  return join(dir, `coil-${triple}`, "coil");
}

const coil = [arg("coil"), process.env.COIL, "coil"].find((b) => b && usable(b)) ?? edgeCoil();
console.log(`coil: ${run(coil, ["--version"])}`);

execFileSync(coil, ["doc", "--config", CONFIG, "--quiet"], { stdio: "inherit" });

// One line per library: its commit and page count.
const count = (dir) =>
  existsSync(dir) ? readdirSync(dir, { recursive: true }).filter((f) => String(f).endsWith(".md")).length : 0;
const lang = JSON.parse(readFileSync(join(CONTENT, "reference/sources.json"), "utf8"));
const api = JSON.parse(readFileSync(join(CONTENT, "api/sources.json"), "utf8"));
console.log(`${"lang".padEnd(8)} ${"coil-lang".padEnd(13)} ${(lang["coil-lang"] ?? "").slice(0, 7)}  ${count(join(CONTENT, "reference"))} page(s)`);
for (const [repo, commit] of Object.entries(api)) {
  const key = repo === "coil-stdlib" ? "stdlib" : repo.replace(/^coil-/, "");
  console.log(`${key.padEnd(8)} ${repo.padEnd(13)} ${String(commit).slice(0, 7)}  ${count(join(CONTENT, "api", key))} page(s)`);
}

rmSync(SOURCES, { recursive: true, force: true });
if (scratch) rmSync(scratch, { recursive: true, force: true });
