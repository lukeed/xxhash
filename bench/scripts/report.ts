import { join } from "node:path";

import type { Result } from "./run";

const ROOT = join(import.meta.dir, "..");
const NAME = "@lukeed/xxhash";
const KINDS = { xxh64: "XXH64", xxh3: "XXH3" };
const SIZES = ["8 B", "64 B", "1 KB", "64 KB", "1 MB"];
const NATIVE = ["Blood", "Zig", "Rust", "Go"];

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
  "Times are medians for one hash, and lower is better.",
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
  for (let [kind, title] of Object.entries(KINDS)) {
    output.push("", `### ${title}`, "");
    output.push(`| Library | ${SIZES.join(" | ")} |`);
    output.push(`| --- |${" ---: |".repeat(SIZES.length)}`);
    let add = (label: string, name: string, library: string) => {
      let times = SIZES.map((size) =>
        runs[name].find(
          (row) => row.library === library && row.task === `${kind} ${size}`,
        ),
      );
      if (!times[0]) return;
      let row = [label, ...times.map((row) => (row ? unit(row.ns) : "—"))];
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

function unit(ns: number): string {
  if (ns < 1000) return `${ns.toFixed(ns < 100 ? 1 : 0)} ns`;
  return `${(ns / 1000).toFixed(ns < 100_000 ? 1 : 0)} µs`;
}
