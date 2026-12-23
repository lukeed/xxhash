import { createXXHash3, createXXHash64 } from "hash-wasm";
import start from "xxhash-wasm";

import type { Library } from "./suite";

/** They compile Wasm from bytes, which Workers don't allow. */
export async function wasm(): Promise<Library[]> {
  let { h64Raw } = await start();
  let xxh64 = await createXXHash64();
  let xxh3 = await createXXHash3();
  return [
    { library: "xxhash-wasm", xxh64: (data) => h64Raw(data) },
    {
      library: "hash-wasm",
      xxh64: (data) => xxh64.init().update(data).digest(),
      xxh3: (data) => xxh3.init().update(data).digest(),
    },
  ];
}
