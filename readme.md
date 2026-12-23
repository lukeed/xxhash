# xxhash

Fast [xxHash](https://xxhash.com) in WebAssembly: XXH64, XXH3 & XXH128. It runs the same in browsers, Workers, Node, Bun & Deno. No dependencies, ESM only.

It's written in [Blood](https://github.com/anomalyco/blood), and tested against the official C library.

> **Heads up:** Blood is pre-alpha, so treat this as experimental. And xxHash isn't secure! Use [`@lukeed/blake3`](https://github.com/lukeed/blake3) if someone could tamper with your data.

## Install

```sh
bun add @lukeed/xxhash
```

## Usage

```ts
import { XXHash } from "@lukeed/xxhash";

let xxhash = await XXHash.init();

let hash = xxhash.xxh64("hello"); // 2794345569481354659n
hash.toString(16).padStart(16, "0"); // "26c7827d889f6da3"
```

Only `init` is async. Create one instance and reuse it. The WebAssembly is 18 KB, or 7 KB gzipped.

### Which one?

- `xxh64` is the fastest here, and the most widely supported.
- `xxh3` is newer, and the fastest in native code. But it relies on a SIMD multiply that Blood can't use yet, so it's slower than `xxh64` here. Use it when something else needs XXH3.
- `xxh128` is the 128-bit XXH3, for when you have billions of items & can't have a collision.

### Loading WebAssembly

`init` finds the `.wasm` file for you:

- Workers use `import source`, the [new standard way](https://github.com/tc39/proposal-source-phase-imports).
- Node & Deno use it too, and read the file from disk if they're too old for it.
- Bun reads the file from disk.
- Browsers fetch it.

If that doesn't suit your setup, pass a compiled module instead. With `import source`:

```ts
import source wasm from "@lukeed/xxhash/xxhash.wasm";

let xxhash = new XXHash(wasm);
```

In a browser, when you serve the file yourself:

```ts
let xxhash = new XXHash(
  await WebAssembly.compileStreaming(fetch("/xxhash.wasm")),
);
```

## API

### `XXHash.init()` or `new XXHash(wasm)`

- `xxh64(data, seed?)` returns a 64-bit `bigint`.
- `xxh3(data, seed?)` returns a 64-bit `bigint`.
- `xxh128(data, seed?)` returns a 128-bit `bigint`.
- `hasher(kind, seed?)` hashes data that arrives in parts. The kind is `"xxh64"`, `"xxh3"` or `"xxh128"`.

`data` is a `Uint8Array` or a string, which is hashed as UTF-8. The seed is a `bigint`, and defaults to `0n`.

### `Hasher`

```ts
let hasher = xxhash.hasher("xxh64");
for await (let chunk of stream) hasher.update(chunk);
let hash = hasher.finish();
```

- `update(data)` adds data.
- `finish()` returns the hash so far. You can keep adding after it.
- `clone()` makes a second hasher that continues from here.
- `reset()` starts again, with the same seed.

Use as many hashers as you like. There's nothing to free.

## Limits

- XXH32 isn't here, and neither are custom XXH3 secrets.
- If a string is split in the middle of an emoji, its parts won't hash like the whole.
- Your runtime must support WebAssembly SIMD.

## Benchmarks

Time for one hash in Chromium 153 on an AMD EPYC 9V45:

| Input | **@lukeed/xxhash** | xxhash-wasm | hash-wasm | **@lukeed/xxhash** (XXH3) | hash-wasm (XXH3) |
| ----- | -----------------: | ----------: | --------: | ------------------------: | ---------------: |
| 8 B   |        **18.3 ns** |     33.2 ns |    178 ns |               **19.6 ns** |           199 ns |
| 64 B  |        **22.6 ns** |     44.3 ns |    178 ns |               **34.9 ns** |           208 ns |
| 1 KB  |        **72.9 ns** |     95.7 ns |    228 ns |                **102 ns** |           317 ns |
| 64 KB |         **3.3 µs** |      3.7 µs |    3.8 µs |                **4.2 µs** |           6.3 µs |
| 1 MB  |        **54.4 µs** |     64.9 µs |   57.5 µs |               **68.1 µs** |          96.2 µs |

But if you only target Bun, use its built-in `Bun.hash`. It's faster at every size, and `xxhash-wasm` beats this package's XXH64 there too.

There's more in [`bench/`](bench/readme.md), with Node, Bun, `workerd`, and native C, Rust, Go, Zig & Blood.

## Build

Use [Blood](https://github.com/anomalyco/blood) 0.0.19, Clang 16+, Rust 1.100 (for its `wasm-ld`), Binaryen 133 & Bun.

```sh
bun install
bun run build
bun run typecheck
bun run test
```

## License

MIT © [Luke Edwards](https://lukeed.com)
