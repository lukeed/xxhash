# Benchmarks

How fast is `@lukeed/xxhash` next to other JavaScript libraries, and next to native code? The numbers are in [results.md](results.md).

## Run it

You need everything from the [main readme](../readme.md#build), plus Go, Rust, Zig, Node & a C compiler.

```sh
bun install
bun run build
bunx playwright-core install chromium-headless-shell
cd bench
bun run all
```

Or one step at a time:

```sh
bun run data    # write the input to out/data.bin
bun run build   # compile every program
bun run start   # run them one by one, write out/results.json
bun run report  # write results.md
```

`bun run start Node Rust` runs only those. The report needs all of them.

## What's measured

One XXH64 or XXH3 hash with 64-bit output & no seed, for inputs of 8 B, 64 B, 1 KB, 64 KB & 1 MB. The input is 1 MB of JavaScript from one pinned npm package, cut into slices. In JavaScript, each slice is a `Uint8Array`. A `Buffer` is one too, and takes the same time in Node.

Strings are separate, from 24 to 1,000,000 characters. They're ASCII or mixed, where 4 of every 16 characters are `é漢😀`. An emoji counts as 2. 21,845 & 21,846 are there because `@lukeed/xxhash` has a 64 KB buffer, and a character can take 3 bytes. Past that, it fills the buffer more than once.

## How

- Every program hashes the same slices, and the runner checks that they all get the same hash.
- A time covers one pass over up to 4096 slices, divided by the count. It's the median of at least 7 passes and 400 ms, after a 200 ms warm-up. In JavaScript, each sample repeats the pass for about 5 ms, because browser clocks are coarse.
- That happens three times for each program, in turn. The lowest median wins.
- Programs run one at a time, on one thread.

## What's compared

- **JavaScript:** [xxhash-wasm](https://github.com/jungomi/xxhash-wasm), [hash-wasm](https://github.com/Daninet/hash-wasm) & [xxhashjs](https://github.com/pierrec/js-xxhash).
- **Native addons:** [@node-rs/xxhash](https://github.com/napi-rs/node-rs) & [xxhash-addon](https://github.com/ktrongnhan/xxhash-addon), in Node & Bun.
- **`Bun.hash`:** what Bun has built in.
- **C:** the official [xxHash](https://github.com/Cyan4973/xxHash), called from Rust with [xxhash-c](https://crates.io/crates/xxhash-c).
- **Rust:** [twox-hash](https://github.com/shepmaster/twox-hash).
- **Go:** [cespare/xxhash](https://github.com/cespare/xxhash) & [zeebo/xxh3](https://github.com/zeebo/xxh3).
- **Zig & Blood:** their standard libraries. Blood's has no XXH3.

## Read it with care

- `@lukeed/xxhash`, `xxhash-wasm` & the native ones return a number or `bigint`. `hash-wasm` & `xxhashjs` return a hex string, which is slower for small inputs.
- `xxhash-wasm` & `xxhashjs` have no XXH3.
- `xxhash-wasm` & `hash-wasm` compile their WebAssembly from bytes, which Workers don't allow. So they're not in the `workerd` tables.
- Native XXH3 uses AVX2 or AVX-512 on this machine. WebAssembly only has 128-bit SIMD.
- A Worker's clock only moves on I/O, so each `workerd` sample includes one local request.
