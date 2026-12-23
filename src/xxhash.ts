import find from "#xxhash";

import { Core } from "./core.js";

import type { Bytes, Kind, Owner } from "./core.js";

export type { Kind };

/**
 * Hashes data with XXH64, XXH3 or XXH128. Strings are hashed as UTF-8.
 *
 * ```ts
 * import { XXHash } from "@lukeed/xxhash";
 *
 * let xxhash = await XXHash.init();
 * let hash = xxhash.xxh64("hello"); // 2794345569481354659n
 * ```
 */
export class XXHash {
  #core: Core;

  /** Use a module that you compiled yourself. Prefer `XXHash.init()`. */
  constructor(wasm: WebAssembly.Module) {
    this.#core = new Core(wasm);
  }

  /** Find and compile the package's own `xxhash.wasm`. */
  static async init(): Promise<XXHash> {
    return new XXHash(await find());
  }

  /** The 64-bit XXH64 hash. */
  xxh64(data: Uint8Array | string, seed = 0n): bigint {
    return this.#core.xxh64(data, seed);
  }

  /** The 64-bit XXH3 hash. */
  xxh3(data: Uint8Array | string, seed = 0n): bigint {
    return this.#core.xxh3(data, seed);
  }

  /** The 128-bit XXH3 hash, also known as XXH128. */
  xxh128(data: Uint8Array | string, seed = 0n): bigint {
    return this.#core.xxh128(data, seed);
  }

  /**
   * Hash data that arrives in parts.
   *
   * ```ts
   * let hasher = xxhash.hasher("xxh64");
   * for await (let chunk of stream) hasher.update(chunk);
   * let hash = hasher.finish();
   * ```
   */
  hasher(kind: Kind, seed = 0n): Hasher {
    if (kind !== "xxh64" && kind !== "xxh3" && kind !== "xxh128")
      throw new TypeError(`Unknown hash: ${kind}`);
    return new Hasher(this.#core, kind, BigInt.asIntN(64, seed));
  }
}

/** A hash in progress. Get one from `xxhash.hasher()`. */
export class Hasher {
  #core: Core;
  #kind: Kind;
  #seed: bigint;
  #state: Bytes | undefined;
  #owner: Owner = { save: (state) => void (this.#state = state) };

  /** @internal */
  constructor(core: Core, kind: Kind, seed: bigint, state?: Bytes) {
    this.#core = core;
    this.#kind = kind;
    this.#seed = seed;
    this.#state = state;
  }

  /** Add data. */
  update(data: Uint8Array | string): this {
    this.#load();
    this.#core.update(this.#kind, data);
    return this;
  }

  /** The hash of all data so far. You can still add more after it. */
  finish(): bigint {
    this.#load();
    return this.#core.finish(this.#kind);
  }

  /** A second hasher that continues from here. */
  clone(): Hasher {
    this.#load();
    this.#core.claim();
    return new Hasher(this.#core, this.#kind, this.#seed, this.#state);
  }

  /** Start again, with the same seed. */
  reset(): this {
    this.#core.claim(this.#owner);
    this.#core.start(this.#kind, this.#seed);
    return this;
  }

  #load() {
    if (this.#core.claim(this.#owner)) return;
    if (this.#state) this.#core.restore(this.#state);
    else this.#core.start(this.#kind, this.#seed);
  }
}
