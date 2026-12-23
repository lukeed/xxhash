import { readFile } from "node:fs/promises";

import { run } from "./suite";
import { native } from "./native";
import { wasm } from "./wasm";

let read = async (path: string) =>
  new Uint8Array(await readFile(new URL(path, import.meta.url)));
let compile = async (name: string) =>
  WebAssembly.compile(await read(`./${name}.wasm`));

let rows = await run({
  data: await read("../data.bin"),
  xxhash: await compile("xxhash"),
  extra: [...(await wasm()), ...(await native())],
});
console.log(JSON.stringify(rows));
