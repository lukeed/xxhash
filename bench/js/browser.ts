import { run } from "./suite";
import { wasm } from "./wasm";

let load = (name: string) =>
  WebAssembly.compileStreaming(fetch(`/js/${name}.wasm`));

export const rows = await run({
  data: new Uint8Array(await (await fetch("/data.bin")).arrayBuffer()),
  xxhash: await load("xxhash"),
  extra: await wasm(),
});
