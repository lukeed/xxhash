# Results

Made by `bun run all`. Don't edit this file. The [readme](readme.md) explains the tasks.

- AMD EPYC 9V45 96-Core Processor, 8 CPUs, linux x64
- Load average: 1.4 at the start, 1.3 at the end
- Node 26.15.1, Bun 1.4.4, workerd 2026-07-01, Go 1.27.5, Rust 1.100.0, Zig 0.17.1, Blood 0.0.19, Chromium 153.0.8010.12

Times are medians for one hash, and lower is better.

## Node

### XXH64

| Library            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **15.8 ns** | **21.6 ns** | **69.5 ns** | **3.3 µs** | **54.0 µs** |
| xxhash-wasm        |     33.2 ns |     43.1 ns |     96.4 ns |     3.7 µs |     64.5 µs |
| hash-wasm          |      180 ns |      184 ns |      228 ns |     3.7 µs |     57.4 µs |
| @node-rs/xxhash    |     69.8 ns |     74.1 ns |      112 ns |     2.7 µs |     41.7 µs |
| xxhashjs           |      9.7 µs |     10.3 µs |     15.8 µs |     391 µs |     6168 µs |

### XXH3

| Library            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **17.6 ns** | **31.6 ns** | **98.4 ns** | **3.8 µs** | **61.8 µs** |
| hash-wasm          |      184 ns |      195 ns |      293 ns |     6.2 µs |     95.3 µs |
| @node-rs/xxhash    |     72.9 ns |     94.1 ns |      451 ns |    22.7 µs |      362 µs |

## Bun

### XXH64

| Library            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **28.1 ns** | **40.2 ns** | **93.3 ns** | **3.8 µs** | **67.3 µs** |
| xxhash-wasm        |     21.2 ns |     26.7 ns |     72.4 ns |     3.4 µs |     59.1 µs |
| hash-wasm          |      224 ns |      240 ns |      273 ns |     3.7 µs |     54.8 µs |
| @node-rs/xxhash    |      119 ns |      124 ns |      163 ns |     2.8 µs |     41.9 µs |
| Bun.hash           |     15.3 ns |     16.0 ns |     54.1 ns |     2.6 µs |     40.5 µs |
| xxhashjs           |      8.6 µs |      9.1 µs |     13.1 µs |     269 µs |     4208 µs |

### XXH3

| Library            |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **31.8 ns** | **50.4 ns** | **117 ns** | **4.1 µs** | **65.7 µs** |
| hash-wasm          |      229 ns |      240 ns |     360 ns |     6.5 µs |     98.7 µs |
| @node-rs/xxhash    |      120 ns |      140 ns |     482 ns |    22.8 µs |      362 µs |
| Bun.hash           |     14.8 ns |     15.4 ns |    24.6 ns |     531 ns |      7.9 µs |

## Chromium

### XXH64

| Library            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **18.3 ns** | **22.6 ns** | **72.9 ns** | **3.3 µs** | **54.4 µs** |
| xxhash-wasm        |     33.2 ns |     44.3 ns |     95.7 ns |     3.7 µs |     64.9 µs |
| hash-wasm          |      178 ns |      178 ns |      228 ns |     3.8 µs |     57.5 µs |
| xxhashjs           |      7.4 µs |      8.4 µs |     19.9 µs |     762 µs |    12100 µs |

### XXH3

| Library            |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **19.6 ns** | **34.9 ns** | **102 ns** | **4.2 µs** | **68.1 µs** |
| hash-wasm          |      199 ns |      208 ns |     317 ns |     6.3 µs |     96.2 µs |

## workerd

### XXH64

| Library            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **16.6 ns** | **23.2 ns** | **78.5 ns** | **3.9 µs** | **62.1 µs** |
| xxhashjs           |      7.6 µs |      8.1 µs |     13.6 µs |     376 µs |     5902 µs |

### XXH3

| Library            |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **18.5 ns** | **34.1 ns** | **116 ns** | **4.7 µs** | **76.7 µs** |

## Across languages

Native code, next to `@lukeed/xxhash` in Node.

### XXH64

| Library                   |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash — Node** | **15.8 ns** | **21.6 ns** | **69.5 ns** | **3.3 µs** | **54.0 µs** |
| Blood std — Blood         |      2.5 ns |      7.4 ns |     44.7 ns |     2.6 µs |     40.9 µs |
| std.hash — Zig            |      1.5 ns |      4.9 ns |     28.3 ns |     3.2 µs |     50.6 µs |
| xxHash (C) — Rust         |      3.0 ns |      7.9 ns |     43.9 ns |     2.5 µs |     40.4 µs |
| twox-hash — Rust          |      2.3 ns |      7.6 ns |     43.8 ns |     2.5 µs |     40.5 µs |
| cespare/xxhash — Go       |      3.3 ns |      7.9 ns |     44.9 ns |     2.6 µs |     41.2 µs |

### XXH3

| Library                   |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash — Node** | **17.6 ns** | **31.6 ns** | **98.4 ns** | **3.8 µs** | **61.8 µs** |
| std.hash — Zig            |      1.0 ns |      6.0 ns |      3.0 µs |     172 µs |     2750 µs |
| xxHash (C) — Rust         |      1.9 ns |      3.3 ns |     27.3 ns |     1.6 µs |     26.1 µs |
| twox-hash — Rust          |      2.0 ns |      3.2 ns |     20.1 ns |     1.2 µs |     18.6 µs |
| zeebo/xxh3 — Go           |      3.0 ns |      4.2 ns |     14.8 ns |     471 ns |      7.2 µs |
