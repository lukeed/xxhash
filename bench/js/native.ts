import { xxh3, xxh64 } from "@node-rs/xxhash";
import { XXHash3, XXHash64 } from "xxhash-addon";

import type { Library } from "./suite";

/** Native addons, and what Bun has built in. */
export async function native(): Promise<Library[]> {
  let libraries: Library[] = [
    {
      library: "@node-rs/xxhash",
      xxh64: (data) => xxh64(data),
      xxh3: (data) => xxh3.xxh64(data),
      text64: (text) => xxh64(text),
      text3: (text) => xxh3.xxh64(text),
    },
    {
      library: "xxhash-addon",
      xxh64: (data) => XXHash64.hashInt(data),
      xxh3: (data) => XXHash3.hashInt(data),
      text64: (text) => XXHash64.hashInt(text),
      text3: (text) => XXHash3.hashInt(text),
    },
  ];
  if (typeof Bun !== "undefined")
    libraries.push({
      library: "Bun.hash",
      xxh64: (data) => Bun.hash.xxHash64(data),
      xxh3: (data) => Bun.hash.xxHash3(data),
      text64: (text) => Bun.hash.xxHash64(text),
      text3: (text) => Bun.hash.xxHash3(text),
    });
  return libraries;
}
