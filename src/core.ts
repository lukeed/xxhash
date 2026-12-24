type Exports = {
  memory: WebAssembly.Memory;
  blood_alloc(size: number, align: number): number;
  size(): number;
  xxh64(input: number, length: number, seed: bigint): bigint;
  xxh64_start(state: number, seed: bigint): void;
  xxh64_update(state: number, input: number, length: number): void;
  xxh64_finish(state: number): bigint;
  xxh3(state: number, input: number, length: number, seed: bigint): bigint;
  xxh3_start(state: number, seed: bigint): void;
  xxh3_update(state: number, input: number, length: number): void;
  xxh3_finish(state: number): bigint;
  xxh128(state: number, input: number, length: number, seed: bigint): bigint;
  xxh128_finish(state: number): bigint;
};

export type Kind = "xxh64" | "xxh3" | "xxh128";

export type Bytes = Uint8Array<ArrayBuffer>;

export type Owner = { save(state: Bytes): void };

const BUFFER = 64 * 1024;
const CHARS = Math.floor(BUFFER / 3);
const HIGH = 576;
const TINY = 24;

const encoder = /*#__PURE__*/ new TextEncoder();

/**
 * One Wasm instance with fixed buffers, so its memory never grows. Plain hashes
 * have their own state. Hashers share the other one: it's in memory for one of
 * them at a time, and goes back to its owner when another needs the space.
 */
export class Core {
  #wasm: Exports;
  #memory: Bytes;
  #view: DataView;
  #owner: Owner | undefined;
  #size: number;
  #once: number;
  #state: number;
  #buffer: number;

  constructor(module: WebAssembly.Module) {
    let instance = new WebAssembly.Instance(module);
    this.#wasm = instance.exports as Exports;
    this.#size = this.#wasm.size();
    this.#once = this.#wasm.blood_alloc(this.#size * 2 + BUFFER, 16) >>> 0;
    if (!this.#once) throw new RangeError("Out of WebAssembly memory");
    this.#state = this.#once + this.#size;
    this.#buffer = this.#state + this.#size;
    let buffer = this.#wasm.memory.buffer as ArrayBuffer;
    this.#memory = new Uint8Array(buffer);
    this.#view = new DataView(buffer);
  }

  xxh64(data: Uint8Array | string, seed: bigint): bigint {
    let length = this.#write(data);
    if (length < 0) return this.#long("xxh64", data, seed);
    return BigInt.asUintN(64, this.#wasm.xxh64(this.#buffer, length, seed));
  }

  xxh3(data: Uint8Array | string, seed: bigint): bigint {
    let length = this.#write(data);
    if (length < 0) return this.#long("xxh3", data, seed);
    return BigInt.asUintN(
      64,
      this.#wasm.xxh3(this.#once, this.#buffer, length, seed),
    );
  }

  xxh128(data: Uint8Array | string, seed: bigint): bigint {
    let length = this.#write(data);
    if (length < 0) return this.#long("xxh128", data, seed);
    return this.#join(
      this.#once,
      this.#wasm.xxh128(this.#once, this.#buffer, length, seed),
    );
  }

  /** Make `owner` the one whose state is in memory. True if it already was. */
  claim(owner?: Owner): boolean {
    if (owner && owner === this.#owner) return true;
    let state = this.#state;
    this.#owner?.save(this.#memory.slice(state, state + this.#size));
    this.#owner = owner;
    return false;
  }

  restore(state: Bytes) {
    this.#memory.set(state, this.#state);
  }

  start(kind: Kind, seed: bigint, state = this.#state) {
    if (kind === "xxh64") this.#wasm.xxh64_start(state, seed);
    else this.#wasm.xxh3_start(state, seed);
  }

  update(kind: Kind, data: Uint8Array | string, state = this.#state) {
    let length = this.#write(data);
    if (length >= 0) return this.#add(kind, state, length);
    if (typeof data === "string") {
      let to = this.#memory.subarray(this.#buffer, this.#buffer + BUFFER);
      for (let at = 0, end; at < data.length; at = end) {
        end = Math.min(at + CHARS, data.length);
        let split = (data.charCodeAt(end - 1) & 0xfc00) === 0xd800;
        if (split && end < data.length) end--;
        let { written } = encoder.encodeInto(data.slice(at, end), to);
        this.#add(kind, state, written);
      }
      return;
    }
    for (let at = 0; at < data.length; at += BUFFER) {
      let part = data.subarray(at, at + BUFFER);
      this.#memory.set(part, this.#buffer);
      this.#add(kind, state, part.length);
    }
  }

  finish(kind: Kind, state = this.#state): bigint {
    if (kind === "xxh128")
      return this.#join(state, this.#wasm.xxh128_finish(state));
    return BigInt.asUintN(
      64,
      kind === "xxh64"
        ? this.#wasm.xxh64_finish(state)
        : this.#wasm.xxh3_finish(state),
    );
  }

  #long(kind: Kind, data: Uint8Array | string, seed: bigint): bigint {
    this.start(kind, seed, this.#once);
    this.update(kind, data, this.#once);
    return this.finish(kind, this.#once);
  }

  #add(kind: Kind, state: number, length: number) {
    if (!length) return;
    if (kind === "xxh64") this.#wasm.xxh64_update(state, this.#buffer, length);
    else this.#wasm.xxh3_update(state, this.#buffer, length);
  }

  #join(state: number, low: bigint): bigint {
    let high = this.#view.getBigUint64(state + HIGH, true);
    return (high << 64n) | BigInt.asUintN(64, low);
  }

  /** Copy the data into the buffer. Returns its length, or -1 if it can't fit. */
  #write(data: Uint8Array | string): number {
    let memory = this.#memory;
    let to = this.#buffer;
    let length = data.length;
    if (typeof data !== "string") {
      if (length > BUFFER) return -1;
      if (length > TINY) memory.set(data, to);
      else for (let i = 0; i < length; i++) memory[to + i] = data[i]!;
      return length;
    }
    if (length > CHARS) return -1;
    if (length <= TINY) {
      let i = 0;
      for (; i < length; i++) {
        let code = data.charCodeAt(i);
        if (code > 127) break;
        memory[to + i] = code;
      }
      if (i === length) return length;
    }
    return encoder.encodeInto(data, memory.subarray(to, to + BUFFER)).written;
  }
}
