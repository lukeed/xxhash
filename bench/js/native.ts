import { xxh3, xxh64 } from "@node-rs/xxhash";

import type { Library } from "./suite";

/** Native addons, and what Bun has built in. */
export async function native(): Promise<Library[]> {
  let libraries: Library[] = [
    {
      library: "@node-rs/xxhash",
      xxh64: (data) => xxh64(data),
      xxh3: (data) => xxh3.xxh64(data),
    },
  ];
  if (typeof Bun !== "undefined")
    libraries.push({
      library: "Bun.hash",
      xxh64: (data) => Bun.hash.xxHash64(data),
      xxh3: (data) => Bun.hash.xxHash3(data),
    });
  return libraries;
}
