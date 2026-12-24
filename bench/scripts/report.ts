import { join } from "node:path";

import type { Result } from "./run";

const ROOT = join(import.meta.dir, "..");
const NAME = "@lukeed/xxhash";
const SIZES = ["8 B", "64 B", "1 KB", "64 KB", "1 MB"];
const LENGTHS = ["24", "1000", "21845", "21846", "100000", "1000000"];
const KINDS = {
  xxh64: { title: "XXH64 of bytes", sizes: SIZES },
  xxh3: { title: "XXH3 of bytes", sizes: SIZES },
  "ascii text64": { title: "XXH64 of an ASCII string", sizes: LENGTHS },
  "ascii text3": { title: "XXH3 of an ASCII string", sizes: LENGTHS },
  "mixed text64": { title: "XXH64 of a mixed string", sizes: LENGTHS },
  "mixed text3": { title: "XXH3 of a mixed string", sizes: LENGTHS },
};
const NATIVE = ["Blood", "Zig", "Rust", "Go"];
const TYPES: Record<string, string> = {
  "@lukeed/xxhash": "Wasm",
  "xxhash-wasm": "Wasm",
  "hash-wasm": "Wasm",
  xxhashjs: "JS",
  "@node-rs/xxhash": "⚙️ Native addon",
  "xxhash-addon": "⚙️ Native addon",
  "Bun.hash": "⚙️ Built in",
};

let { machine, load, versions, runs }: Result = await Bun.file(
  join(ROOT, "out/results.json"),
).json();
let lines = [
  "# Results",
  "",
  "Made by `bun run all`. Don't edit this file. The [readme](readme.md) explains the tasks.",
  "",
  `- ${machine}`,
  `- Load average: ${load.map((value) => value.toFixed(1)).join(" at the start, ")} at the end`,
  `- ${Object.entries(versions)
    .map((pair) => pair.join(" "))
    .join(", ")}`,
  "",
  "Times are medians for one hash, and lower is better. ⚙️ marks native code.",
  "",
  "In JavaScript, bytes are a `Uint8Array`. A `Buffer` takes the same time in Node.",
];
for (let name of Object.keys(runs))
  if (!NATIVE.includes(name)) lines.push("", `## ${name}`, ...speed([name]));
lines.push(
  "",
  "## Across languages",
  "",
  `Native code, next to \`${NAME}\` in Node.`,
  ...speed(NATIVE, "Node"),
);
await Bun.write(join(ROOT, "results.md"), `${lines.join("\n")}\n`);

function speed(names: string[], base?: string): string[] {
  let output: string[] = [];
  for (let [kind, { title, sizes }] of Object.entries(KINDS)) {
    if (base && sizes === LENGTHS) continue;
    output.push("", `### ${title}`, "");
    output.push(`| Library | Type | ${sizes.map(label).join(" | ")} |`);
    output.push(`| --- | --- |${" ---: |".repeat(sizes.length)}`);
    let add = (title: string, name: string, library: string) => {
      let times = sizes.map((size) =>
        runs[name].find(
          (row) => row.library === library && row.task === `${kind} ${size}`,
        ),
      );
      if (!times[0]) return;
      let row = [
        title,
        TYPES[library] ?? "⚙️ Native",
        ...times.map((row) => (row ? unit(row.ns) : "—")),
      ];
      if (library === NAME) row = row.map((cell) => `**${cell}**`);
      output.push(`| ${row.join(" | ")} |`);
    };
    if (base) add(`${NAME} — ${base}`, base, NAME);
    for (let name of names)
      for (let library of new Set(runs[name].map((row) => row.library)))
        add(base ? `${library} — ${name}` : library, name, library);
  }
  return output;
}

function label(size: string) {
  return /B$/.test(size) ? size : `${Number(size).toLocaleString("en")} chars`;
}

function unit(ns: number): string {
  if (ns < 1000) return `${ns.toFixed(ns < 100 ? 1 : 0)} ns`;
  return `${(ns / 1000).toFixed(ns < 100_000 ? 1 : 0)} µs`;
}
