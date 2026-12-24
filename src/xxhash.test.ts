import { expect, test } from "bun:test";
import { xxh3 as native, xxh64 as native64 } from "@node-rs/xxhash";

import { XXHash } from "../dist/xxhash.js";

import vectors from "./vectors.json";

import type { Kind } from "../dist/xxhash.js";

const KINDS: Kind[] = ["xxh64", "xxh3", "xxh128"];

let xxhash = await XXHash.init();
let data = input(300_000);

test("matches the official C library", () => {
  for (let [size, seed, ...hashes] of vectors as [number, ...string[]][]) {
    let slice = data.subarray(0, size);
    for (let [n, kind] of KINDS.entries())
      expect(hex(xxhash[kind](slice, BigInt(`0x${seed}`)), kind)).toBe(
        hashes[n]!,
      );
  }
});

test("gets the same hash in parts", () => {
  let next = seeded(1);
  for (let kind of KINDS)
    for (let n = 0; n < 300; n++) {
      let size = next(n % 10 ? 3000 : 200_000);
      let max = 1 + next([10, 300, 70_000][n % 3]!);
      let seed = n % 2 ? 0n : BigInt(next(1e9));
      let hasher = xxhash.hasher(kind, seed);
      for (let at = 0; at < size;) {
        let part = Math.min(next(max + 1), size - at);
        hasher.update(data.subarray(at, at + part));
        at += part || 1;
        if (!part) hasher.update(data.subarray(at - 1, at));
      }
      expect(hasher.finish()).toBe(xxhash[kind](data.subarray(0, size), seed));
    }
});

test("matches the native library for random seeds", () => {
  let next = seeded(2);
  for (let n = 0; n < 500; n++) {
    let slice = data.subarray(0, next(1000));
    let seed = (BigInt(next(2 ** 31)) << 32n) | BigInt(next(2 ** 31));
    expect(xxhash.xxh64(slice, seed)).toBe(native64(slice, seed));
    expect(xxhash.xxh3(slice, seed)).toBe(native.xxh64(slice, seed));
    expect(xxhash.xxh128(slice, seed)).toBe(native.xxh128(slice, seed));
  }
});

test("hashes strings as UTF-8", () => {
  let texts = ["", "hello", "héllo", "a".repeat(23) + "é", "\ud800", "日本"];
  for (let text of ["a", "é", "日", "🎉"])
    for (let size of [24, 25, 1000, 21_845, 21_846, 40_000])
      texts.push(text.repeat(size));
  for (let text of texts)
    for (let kind of KINDS) {
      let hash = xxhash[kind](new TextEncoder().encode(text), 7n);
      expect(xxhash[kind](text, 7n)).toBe(hash);
      expect(xxhash.hasher(kind, 7n).update(text).finish()).toBe(hash);
    }
});

test("hashes long strings of mixed characters", () => {
  let next = seeded(4);
  let pieces = ["a", "é", "日", "🎉", "\ud83c", "\udf89"];
  for (let n = 0; n < 300; n++) {
    let text = "";
    while (text.length < 70_000)
      text += pieces[next(pieces.length)]!.repeat(1 + next(9000));
    let bytes = new TextEncoder().encode(text);
    expect(xxhash.xxh3(text)).toBe(native.xxh64(bytes));
    let hasher = xxhash.hasher("xxh64").update("a").update(text);
    expect(hasher.finish()).toBe(
      native64(Buffer.concat([Buffer.from("a"), bytes])),
    );
  }
});

test("keeps a character whole between parts of a long string", () => {
  for (let size = 21_840; size < 21_850; size++) {
    let text = "a".repeat(size) + "🎉".repeat(30_000);
    let bytes = new TextEncoder().encode(text);
    expect(xxhash.xxh3(text)).toBe(native.xxh64(bytes));
  }
});

test("keeps many hashers apart", () => {
  let next = seeded(3);
  let all = Array.from({ length: 12 }, (_, n) => ({
    kind: KINDS[n % 3]!,
    size: 0,
    hasher: xxhash.hasher(KINDS[n % 3]!, BigInt(n)),
  }));
  for (let n = 0; n < 2000; n++) {
    let item = all[next(12)]!;
    let size = next(400);
    item.hasher.update(data.subarray(item.size, item.size + size));
    item.size += size;
    xxhash.xxh3(data.subarray(0, next(2000)), 5n);
  }
  for (let [n, { kind, size, hasher }] of all.entries())
    expect(hasher.finish()).toBe(
      xxhash[kind](data.subarray(0, size), BigInt(n)),
    );
});

test("can finish, continue, clone & reset", () => {
  for (let kind of KINDS)
    for (let size of [0, 10, 240, 241, 5000]) {
      let hasher = xxhash.hasher(kind, 9n).update(data.subarray(0, size));
      let hash = xxhash[kind](data.subarray(0, size), 9n);
      expect(hasher.finish()).toBe(hash);
      expect(hasher.finish()).toBe(hash);
      let clone = hasher.clone();
      hasher.update(data.subarray(size, size + 1000));
      expect(hasher.finish()).toBe(
        xxhash[kind](data.subarray(0, size + 1000), 9n),
      );
      expect(clone.finish()).toBe(hash);
      expect(hasher.reset().finish()).toBe(xxhash[kind]("", 9n));
    }
});

test("wraps seeds to 64 bits", () => {
  for (let kind of KINDS) {
    let hash = xxhash[kind]("hello", -1n);
    expect(xxhash[kind]("hello", 2n ** 64n - 1n)).toBe(hash);
    expect(xxhash.hasher(kind, -1n).update("hello").finish()).toBe(hash);
  }
});

test("rejects an unknown hash", () => {
  expect(() => xxhash.hasher("md5" as Kind)).toThrow(TypeError);
});

test("works on a view into a larger buffer", () => {
  for (let kind of KINDS)
    expect(xxhash[kind](data.subarray(100, 1200))).toBe(
      xxhash[kind](data.slice(100, 1200)),
    );
});

function hex(hash: bigint, kind: Kind) {
  return hash.toString(16).padStart(kind === "xxh128" ? 32 : 16, "0");
}

/** The generator that made the vectors. */
function input(size: number) {
  let state = 1;
  return Uint8Array.from({ length: size }, () => {
    state = (Math.imul(state, 1103515245) + 12345) >>> 0;
    return state >>> 16;
  });
}

function seeded(seed: number) {
  let state = seed + 0x9e3779b9;
  return (max: number) => {
    state = Math.imul(state ^ (state >>> 15), 0x2c1b3c6d);
    state = Math.imul(state ^ (state >>> 12), 0x297a2d39) + 0x6d2b79f5;
    return ((state ^ (state >>> 15)) >>> 0) % max;
  };
}
