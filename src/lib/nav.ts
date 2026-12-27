// Documentation structure. The markdown under src/content/docs is synced from
// the language repo, so ordering, grouping and short labels live here rather
// than in frontmatter. Docs not listed below still build and show up under
// "More" so nothing silently disappears from the sidebar.

import type { CollectionEntry } from "astro:content";
import { packages } from "./packages";

export type Track = "learn" | "reference" | "packages";

export type NavLink = {
  /** Nested links, shown under this one while a page inside it is open. */
  children?: NavLink[];
  /** Doc collection id, e.g. "manual/tutorial/01-basics". */
  id?: string;
  /** Site path or external URL (used instead of id). */
  href?: string;
  label: string;
  /** Shorter label for the sidebar, where a parent already gives the context (submodules). */
  short?: string;
  /** Set on API reference module pages: the module path, e.g. "io::fs". */
  module?: string;
  /** One-line summary shown on hub pages and pager cards. */
  hint?: string;
};

export type NavGroup = {
  key: string;
  title: string;
  track: Track;
  blurb: string;
  items: NavLink[];
};

export const REPO = "https://github.com/ardax-corp/coil-lang";
export const RELEASES = `${REPO}/releases`;
export const NIGHTLY = `${REPO}/actions/workflows/release-binaries.yml`;
export const STDLIB = "/packages/stdlib";
export const SHOWCASE = `${REPO}/blob/main/examples/projects/README.md`;
export const INTERNALS = `${REPO}/blob/main/docs/internals/README.md`;
export const SPOOL = "/packages/spool";

export const groups: NavGroup[] = [
  {
    key: "start",
    title: "Start here",
    track: "learn",
    blurb: "What Coil is, how to install it, and your first program.",
    items: [
      { id: "index", label: "Overview", hint: "The language at a glance and where to start." },
      { id: "manual/getting-started", label: "Getting started", hint: "Install coil and spool, run a first program, start a project." },
    ],
  },
  {
    key: "tutorial",
    title: "Tutorial",
    track: "learn",
    blurb: "Sixteen chapters, from your first program to tasks, threads, macros and C.",
    items: [
      { id: "manual/tutorial/01-basics", label: "Basics", hint: "Printing, variables, functions, `if` and loops." },
      { id: "manual/tutorial/02-types-and-variables", label: "Types & variables", hint: "Built-in types, inference, `as`, strings, tuples, records, constants." },
      { id: "manual/tutorial/03-collections", label: "Collections", hint: "Arrays, `Vec`, maps and sets; sorting, mapping, filtering." },
      { id: "manual/tutorial/04-classes", label: "Classes", hint: "Fields, methods, `pub`, static functions, `derive`, generic classes." },
      { id: "manual/tutorial/05-enums-and-match", label: "Enums & match", hint: "Cases with data, `match`, `Option`, `if let`." },
      { id: "manual/tutorial/06-error-handling", label: "Error handling", hint: "`Result`, `raise`, `?`, `??` and `panic`." },
      { id: "manual/tutorial/07-traits-and-generics", label: "Traits & generics", hint: "Generic functions, bounds, your own traits, trait-typed values." },
      { id: "manual/tutorial/08-closures", label: "Functions as values", hint: "Lambdas, `use (…)` captures, returning functions, partial application." },
      { id: "manual/tutorial/09-modules", label: "Modules & packages", hint: "Files as modules, `use`, and packages with spool." },
      { id: "manual/tutorial/10-files-and-io", label: "Files & IO", hint: "The terminal, files, directories, arguments and permissions." },
      { id: "manual/tutorial/11-testing", label: "Testing", hint: "`test` blocks, `assert!`, doc examples and contracts." },
      { id: "manual/tutorial/12-generators", label: "Generators", hint: "`gen fn`, `yield`, lazy sequences and pipelines." },
      { id: "manual/tutorial/13-tasks", label: "Tasks", hint: "Concurrent IO on one thread: scopes, channels, timeouts." },
      { id: "manual/tutorial/14-threads", label: "Threads", hint: "Parallel CPU work: `spawn`, `join`, channels, mutexes." },
      { id: "manual/tutorial/15-macros", label: "Macros", hint: "`name!(…)`, `#[attr(…)]` and `#[derive(…)]`: code that writes code." },
      { id: "manual/tutorial/16-ffi", label: "Calling C", hint: "`extern` blocks, `dload` and the flags that allow a library." },
    ],
  },
  {
    key: "next",
    title: "Keep going",
    track: "learn",
    blurb: "Runnable programs and larger projects to read after the tutorial.",
    items: [
      { id: "manual/simd", label: "Using SIMD", hint: "Process numbers and bytes in blocks with the built-in simd module." },
      { id: "manual/examples", label: "Examples catalog", hint: "Every runnable demo in the repository, with expected output." },
      { href: SHOWCASE, label: "Showcase projects", hint: "Multi-file apps with co-located tests." },
      { href: STDLIB, label: "coil-stdlib", hint: "Userland standard library: collections, text, IO adapters." },
    ],
  },
  {
    key: "language",
    title: "Language",
    track: "reference",
    blurb: "Grammar, type system and the rules the compiler enforces.",
    items: [
      { href: "/docs/reference", label: "Reference index", hint: "Every module, type and function, and the language pages." },
      { id: "language/cli", label: "Command line", hint: "Every `coil` command and the flags you will use." },
      { id: "language/syntax", label: "Syntax", hint: "Grammar overview: declarations, statements, expressions." },
      { id: "language/types", label: "Type system", hint: "Inference, generics, traits, aliases, aggregates." },
      { id: "language/operators", label: "Operators", hint: "Precedence table and operand rules." },
      { id: "language/arrays", label: "Arrays & Vec", hint: "Fixed `[T; N]` and growable `Vec<T>`." },
      { id: "language/casts", label: "Casts", hint: "`expr as T` between primitives." },
      { id: "language/modules", label: "Modules", hint: "`use`, `mod`, roots and how a path finds its file." },
      { id: "language/macros", label: "Macros", hint: "Derives, attribute macros, `name!(…)` macros, `quote`." },
      { id: "language/comptime", label: "Compile-time code", hint: "Computed `const`s, `comptime` and IO grants." },
      { id: "language/effects", label: "Effects", hint: "`pure fn`, `uses {…}` and inferred effects." },
      { id: "language/contracts", label: "Contracts", hint: "`requires`, `ensures`, invariants and `--contracts` levels." },
      { id: "language/opt-hints", label: "Optimizer hints", hint: "`#[inline]`, `#[cold]`, `#[hot]` and the inline limits per `-O` level." },
      { id: "language/realtime", label: "Realtime functions", hint: "`#[realtime]`: no collection or auto-par waits in the call; allocations and blocking calls reported." },
      { id: "language/signals", label: "Signals", hint: "Ctrl+C, `SIGTERM` and other signals: a handler, a clean stop with every `defer` run, and child processes." },
      { id: "language/native-code", label: "Native code", hint: "The JIT, compiled archives, native executables from `coil package` and the MIR interpreter." },
      { id: "language/cross-compiling", label: "Cross-compiling", hint: "`--target`: Windows, macOS and static Linux executables from any machine." },
      { id: "language/mobile-and-web", label: "Android, iOS and the browser", hint: "An Android app's `.so`, an iOS app's static library, a WebAssembly page on a canvas." },
      { id: "language/new-platforms", label: "Platforms of your own", hint: "`target.toml` for a platform coil has no target for, and the C table its runtime calls." },
      { id: "language/memory", label: "Memory", hint: "Reference counts, copy-on-write, early freeing and the cycle collector." },
      { id: "language/memory-strategies", label: "Memory strategies", hint: "`#[memory(…)]`: reference counts, an arena or a tracing collector; arena regions and `#[no_alloc]`." },
      { id: "language/permissions", label: "Permissions", hint: "`--allow-read`, `--allow-net` and the reachability check." },
      { id: "language/panic", label: "Panics", hint: "`panic` and what aborts a program." },
      { id: "language/done", label: "done", hint: "Has a coroutine finished?" },
      { id: "language/test-harness", label: "Tests", hint: "`test(\"…\") { … }` cases run by `coil test`." },
      { id: "language/documentation", label: "Documentation", hint: "`///` and `//!` docs, `coil doc`, themes and `coil doc show`." },
      { id: "language/project-config", label: "coil.toml", hint: "Project manifest: roots, entry, package metadata." },
      { id: "language/error-codes", label: "Error codes", hint: "Stable `E####` diagnostics." },
      { id: "language/host-natives", label: "Embedding Coil", hint: "`extern fn`: a C, C++ or Rust host calls Coil." },
      { id: "language/not-builtins", label: "What is not built in", hint: "Where the compiler stops and userland starts." },
    ],
  },
  {
    key: "tools",
    title: "Build tool: wire",
    track: "reference",
    blurb: "Build projects with more than one step from a `wire.toml`: generated code, several programs, C hosts, assets, tests and cross builds.",
    items: [
      { id: "tools/wire", label: "wire", hint: "What wire is for, installing it, and a first project." },
      { id: "tools/wire/wire-toml", label: "wire.toml", hint: "Every table and key: variables, profiles, the environment, recipes and built-in steps." },
      { id: "tools/wire/commands", label: "Command line", hint: "Every flag, the graph, `--why`, cleaning, exit status and tab completion." },
      { id: "tools/wire/caching", label: "Caching", hint: "When a recipe runs, early cutoff, `.wire/` and the output store." },
      { id: "tools/wire/running", label: "Running and watching", hint: "Parallel runs, Ctrl+C, `--strict`, `--watch` and cross builds." },
      { id: "tools/wire/ci", label: "wire in CI", hint: "Install on a runner, build with `--strict`, keep `.wire/` between runs." },
    ],
  },
];

export function docHref(id: string): string {
  if (id === "index") return "/docs/overview";
  return `/docs/${id.replace(/\/index$/, "")}`;
}

export function linkHref(item: NavLink): string {
  return item.id ? docHref(item.id) : item.href!;
}

export function isExternal(item: NavLink): boolean {
  return !item.id && /^https?:/.test(item.href ?? "");
}

/** Strip markdown (backticks, links) from a frontmatter title. */
export function plainTitle(title: string): string {
  return title
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/`/g, "")
    .trim();
}

/** Render inline `code` in short labels/hints as <code>. Input is trusted (this file). */
export function inlineCode(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

const warned = new Set<string>();

/**
 * Groups including a trailing "More" group for any doc that is not listed
 * above, so newly synced pages are still reachable.
 */
export function resolveGroups(docs: CollectionEntry<"docs">[]): NavGroup[] {
  const existing = new Set(docs.map((d) => d.id));
  const present = groups.map((g) => ({
    ...g,
    items: g.items.filter((i) => {
      if (!i.id || existing.has(i.id)) return true;
      if (!warned.has(i.id)) {
        warned.add(i.id);
        console.warn(`[nav] "${i.id}" is listed in src/lib/nav.ts but no such doc exists; skipping.`);
      }
      return false;
    }),
  }));
  const listed = new Set(groups.flatMap((g) => g.items.map((i) => i.id).filter(Boolean)));
  const extra = docs
    .filter((d) => !listed.has(d.id))
    .sort((a, b) => a.id.localeCompare(b.id))
    .map((d) => ({ id: d.id, label: plainTitle(d.data.title) }));
  if (extra.length === 0) return present;
  return [
    ...present,
    {
      key: "more",
      title: "More",
      track: extra.every((e) => e.id.startsWith("manual/")) ? "learn" : "reference",
      blurb: "Other pages.",
      items: extra,
    },
  ];
}

export type Located = {
  group: NavGroup;
  item: NavLink;
  /** Position within the track (learn or reference), internal pages only. */
  prev?: NavLink;
  next?: NavLink;
  /** 1-based chapter number when the page is a tutorial chapter. */
  chapter?: number;
  chapters?: number;
};

/** An item followed by its nested children, depth first. */
function flatten(items: NavLink[]): NavLink[] {
  return items.flatMap((i) => [i, ...flatten(i.children ?? [])]);
}

/** The listed link an href belongs to: itself, or its nearest listed parent path. */
function nearest(all: NavGroup[], href: string): string | undefined {
  const listed = new Set(all.flatMap((g) => flatten(g.items)).map(linkHref));
  for (let h = href; h.length > 1; h = h.replace(/\/[^/]*$/, "")) if (listed.has(h)) return h;
  return undefined;
}

/** Find the page at `href` (a site path) and its neighbours within its track. */
export function locate(all: NavGroup[], href: string): Located | undefined {
  const target = nearest(all, href);
  if (!target) return undefined;
  const at = (i: NavLink) => linkHref(i) === target;
  // A page can be linked from several tracks (coil-stdlib is also under
  // Learn → Keep going); it belongs to the track its URL lives in.
  const home: Track | undefined = href.startsWith("/packages/") ? "packages" : undefined;
  const matches = all.filter((g) => flatten(g.items).some(at));
  const group = matches.find((g) => !home || g.track === home) ?? matches[0];
  if (!group) return undefined;
  const item = flatten(group.items).find(at)!;
  const sequence = all.filter((g) => g.track === group.track).flatMap((g) => flatten(g.items).filter((i) => !isExternal(i)));
  const pos = sequence.findIndex(at);
  const exact = target === href;
  const located: Located = {
    group,
    item,
    prev: exact ? sequence[pos - 1] : undefined,
    next: exact ? sequence[pos + 1] : undefined,
  };
  if (group.key === "tutorial") {
    located.chapter = group.items.indexOf(item) + 1;
    located.chapters = group.items.length;
  }
  return located;
}

// -------------------------------------------------------------- reference

export const REFERENCE = "/docs/reference";

/** "io/fs/index" → "/docs/reference/io/fs"; "io/open" → "/docs/reference/io/open". */
export function referenceHref(id: string): string {
  return `${REFERENCE}/${id.replace(/(^|\/)index$/, "")}`.replace(/\/$/, "");
}

/** Sections of the API reference, by module path. */
export const REFERENCE_SECTIONS: { key: string; title: string; blurb: string; pick: (m: CollectionEntry<"reference">) => boolean }[] = [
  {
    key: "ref-core",
    title: "Prelude & primitives",
    blurb: "In scope in every file, no `use` needed.",
    pick: (m) => ["types", "keywords"].includes(m.data.module) || m.data.module === "prelude" || m.data.module.startsWith("prelude::"),
  },
  {
    key: "ref-builtin",
    title: "Compiler modules",
    blurb: "Shipped with the compiler; import what you use.",
    pick: (m) => m.data.origin !== "stdlib",
  },
];

export { REFERENCE_KINDS } from "./reference-kinds.mjs";

const KIND_RANK: Record<string, number> = { primitive: 0, class: 1, enum: 1, trait: 2, type: 3, const: 4, macro: 5, fn: 6, keyword: 7 };

/** A generated API page: the language reference, or the stdlib / a package (with `package`). */
type ApiEntry = CollectionEntry<"reference"> | CollectionEntry<"api">;

/** Module pages in display order (parents before children). */
export function referenceModules<E extends ApiEntry>(entries: E[]): E[] {
  const first = ["prelude", "prelude::ops", "prelude::math", "types", "keywords"];
  const rank = (m: string) => (first.includes(m) ? first.indexOf(m) : first.length);
  return entries
    .filter((e) => e.data.kind === "module")
    .sort((a, b) => rank(a.data.module) - rank(b.data.module) || a.data.module.localeCompare(b.data.module));
}

/** Items directly in a module (not members of a type), in display order. */
export function moduleItems<E extends ApiEntry>(entries: E[], module: string): E[] {
  return entries
    .filter((e) => e.data.module === module && e.data.kind !== "module" && !e.data.parent)
    .sort((a, b) => (KIND_RANK[a.data.kind] ?? 9) - (KIND_RANK[b.data.kind] ?? 9) || a.data.order - b.data.order);
}

/**
 * Sidebar groups for the API reference (Reference track). Submodules nest under
 * their parent module (io → io::fs, io::net → io::net::tcp) when the parent is
 * in the same section; each module lists its submodules, then its items.
 */
export function referenceGroups(entries: CollectionEntry<"reference">[]): NavGroup[] {
  const mods = referenceModules(entries);
  const taken = new Set<string>();
  return REFERENCE_SECTIONS.map((sec) => {
    const picked = mods.filter((m) => !taken.has(m.id) && sec.pick(m));
    picked.forEach((m) => taken.add(m.id));
    return {
      key: sec.key,
      title: sec.title,
      track: "reference" as const,
      blurb: sec.blurb,
      items: moduleTree(entries, picked, (e) => referenceHref(e.id)),
    };
  });
}

/** Top-level module links for `picked`, each with its submodules, then its items. */
function moduleTree<E extends ApiEntry>(entries: E[], picked: E[], href: (e: E) => string): NavLink[] {
  const names = new Set(picked.map((m) => m.data.module));
  // Nearest listed ancestor: "io::net::tcp" → "io::net", else "io", else none.
  const parentOf = (module: string) => {
    for (let p = module; p.includes("::"); ) {
      p = p.replace(/::[^:]+$/, "");
      if (names.has(p)) return p;
    }
    return undefined;
  };
  const link = (m: E, parent?: string): NavLink => ({
    href: href(m),
    label: m.data.title,
    short: parent ? m.data.module.slice(parent.length + 2) : undefined,
    module: m.data.module,
    hint: m.data.description,
    children: [
      ...picked.filter((s) => parentOf(s.data.module) === m.data.module).map((s) => link(s, m.data.module)),
      ...moduleItems(entries, m.data.module).map((e) => ({
        href: href(e),
        label: e.data.kind === "macro" ? `${e.data.name}!` : e.data.name,
        hint: e.data.description,
      })),
    ],
  });
  return picked.filter((m) => !parentOf(m.data.module)).map((m) => link(m));
}

// ------------------------------------------------------ package API reference

/** "json/json/Json" → "/packages/json/reference/json/Json"; "json/json/index" → "/packages/json/reference/json". */
export function apiHref(id: string): string {
  const [pkg, ...rest] = id.split("/");
  return `${apiRoot(pkg)}/${rest.join("/")}`.replace(/(^|\/)index$/, "").replace(/\/$/, "");
}

/** Landing page of a package's API reference: "/packages/json/reference". */
export const apiRoot = (pkg: string) => `/packages/${pkg}/reference`;

/** A package's API pages (`package` is "stdlib" or a package name). */
export function apiEntries(entries: CollectionEntry<"api">[], pkg: string): CollectionEntry<"api">[] {
  return entries.filter((e) => e.data.package === pkg);
}

/** Sidebar link to a package's API reference, with its modules nested below. */
export function apiLink(entries: CollectionEntry<"api">[], pkg: string): NavLink | undefined {
  const mine = apiEntries(entries, pkg);
  if (!mine.length) return undefined;
  return {
    href: apiRoot(pkg),
    label: "API reference",
    hint: "Every module, type and function, generated from the source's doc comments.",
    children: moduleTree(mine, referenceModules(mine), (e) => apiHref(e.id)),
  };
}

/** Every module link in a reference group, parents before their submodules. */
export function referenceModuleLinks(items: NavLink[]): NavLink[] {
  return items.filter((i) => i.module).flatMap((i) => [i, ...referenceModuleLinks(i.children ?? [])]);
}

// --------------------------------------------------------------- packages

/** Display names for packages that are not in src/lib/packages.ts. */
const TOOLING: Record<string, { title: string; blurb: string }> = {
  spool: { title: "spool", blurb: "The package manager: commands, manifest and lockfile." },
  stdlib: { title: "coil-stdlib", blurb: "The userland standard library." },
  greet: { title: "greet (example)", blurb: "A minimal package consumed via spool." },
};

const PAGE_LABELS: Record<string, string> = {
  index: "Overview",
  guide: "Guide",
  consume: "Install & use",
};

/** "json/consume" → "/packages/json/consume"; "json" (its README) → "/packages/json". */
export function packageHref(id: string): string {
  return `/packages/${id.replace(/\/index$/, "")}`;
}

function splitId(id: string): [string, string] {
  const [pkg, page = "index"] = id.split("/");
  return [pkg, page];
}

/**
 * One sidebar group per package, in the Packages track. Pages are ordered:
 * overview, hand-written pages by `order`, then the order the package's guide
 * (or README) links to them, then alphabetically.
 */
export function packageGroups(entries: CollectionEntry<"ecosystem">[], api: CollectionEntry<"api">[] = []): NavGroup[] {
  const byPkg = new Map<string, CollectionEntry<"ecosystem">[]>();
  for (const e of entries) {
    const [pkg] = splitId(e.id);
    byPkg.set(pkg, [...(byPkg.get(pkg) ?? []), e]);
  }
  const known = ["spool", "stdlib", ...packages.map((p) => p.name), "greet"];
  const order = [...known.filter((k) => byPkg.has(k)), ...[...byPkg.keys()].filter((k) => !known.includes(k)).sort()];

  return order.map((pkg) => {
    const pages = byPkg.get(pkg)!;
    const index = pages.find((p) => splitId(p.id)[1] === "index");
    const guide = pages.find((p) => splitId(p.id)[1] === "guide");
    const linkOrder = `${guide?.body ?? ""}\n${index?.body ?? ""}`;
    const pos = (e: CollectionEntry<"ecosystem">) => {
      const at = linkOrder.indexOf(`](${packageHref(e.id)})`);
      return at < 0 ? Number.MAX_SAFE_INTEGER : at;
    };
    const rank = (e: CollectionEntry<"ecosystem">) => {
      const page = splitId(e.id)[1];
      if (page === "index") return -2;
      if (page === "guide") return -1;
      return e.data.order ?? 1000;
    };
    pages.sort((a, b) => rank(a) - rank(b) || pos(a) - pos(b) || a.id.localeCompare(b.id));

    const meta = packages.find((p) => p.name === pkg);
    const items: NavLink[] = pages.map((e) => ({
      href: packageHref(e.id),
      label: PAGE_LABELS[splitId(e.id)[1]] ?? plainTitle(e.data.title),
      hint: e.data.description,
    }));
    // The generated API reference sits right after the overview.
    const reference = apiLink(api, pkg);
    if (reference) items.splice(1, 0, reference);
    return {
      key: `pkg-${pkg}`,
      title: TOOLING[pkg]?.title ?? pkg,
      track: "packages" as const,
      blurb: TOOLING[pkg]?.blurb ?? meta?.summary ?? "",
      items,
    };
  });
}

/** Every docs group: learn, reference and packages tracks. */
export function allGroups(
  docs: CollectionEntry<"docs">[],
  ecosystem: CollectionEntry<"ecosystem">[],
  reference: CollectionEntry<"reference">[] = [],
  api: CollectionEntry<"api">[] = [],
): NavGroup[] {
  return [...resolveGroups(docs), ...referenceGroups(reference), ...packageGroups(ecosystem, api)];
}
