export default async () => {
  let response = await fetch(new URL("./xxhash.wasm", import.meta.url));
  if (!response.ok)
    throw new Error(`Cannot load xxhash.wasm: ${response.status}`);
  return WebAssembly.compile(await response.arrayBuffer());
};
