# Results

Made by `bun run all`. Don't edit this file. The [readme](readme.md) explains the tasks.

- AMD EPYC 9V45 96-Core Processor, 8 CPUs, linux x64
- Load average: 8.7 at the start, 10.1 at the end
- Node 26.15.1, Bun 1.5.0, workerd 2026-07-01, Go 1.27.5, Rust 1.100.0, Zig 0.17.1, Blood 0.0.19, Chromium 153.0.8010.12

Times are medians for one hash, and lower is better. ⚙️ marks native code.

## Node

### XXH64

| Library            | Type            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **15.9 ns** | **21.7 ns** | **70.0 ns** | **3.3 µs** | **54.4 µs** |
| xxhash-wasm        | Wasm            |     35.3 ns |     43.4 ns |     97.5 ns |     3.7 µs |     64.3 µs |
| hash-wasm          | Wasm            |      178 ns |      184 ns |      229 ns |     3.7 µs |     57.1 µs |
| @node-rs/xxhash    | ⚙️ Native addon |     86.0 ns |     76.3 ns |      115 ns |     2.7 µs |     42.0 µs |
| xxhash-addon       | ⚙️ Native addon |     33.9 ns |     37.7 ns |     75.2 ns |     2.7 µs |     41.7 µs |
| xxhashjs           | JS              |      9.6 µs |     10.2 µs |     15.8 µs |     392 µs |     6205 µs |

### XXH3

| Library            | Type            |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **17.6 ns** | **32.1 ns** | **101 ns** | **3.9 µs** | **62.5 µs** |
| hash-wasm          | Wasm            |      188 ns |      196 ns |     316 ns |     6.2 µs |     95.7 µs |
| @node-rs/xxhash    | ⚙️ Native addon |     73.3 ns |     94.3 ns |     444 ns |    22.8 µs |      363 µs |
| xxhash-addon       | ⚙️ Native addon |     33.5 ns |     33.8 ns |    48.6 ns |     1.2 µs |     17.9 µs |

### XXH64 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **63.9 ns** |  **108 ns** |   **1.3 µs** |   **1.4 µs** |    **6.0 µs** |     **59.0 µs** |
| xxhash-wasm        | Wasm            |     70.7 ns |      121 ns |       1.4 µs |       1.4 µs |        6.2 µs |         67.4 µs |
| hash-wasm          | Wasm            |      283 ns |      570 ns |       3.7 µs |       3.4 µs |       14.0 µs |          125 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      119 ns |      187 ns |       1.7 µs |       1.7 µs |        7.1 µs |         72.3 µs |
| xxhash-addon       | ⚙️ Native addon |     88.1 ns |      221 ns |       4.1 µs |       2.7 µs |        9.8 µs |         94.9 µs |

### XXH3 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **61.7 ns** |  **137 ns** |   **1.5 µs** |   **1.6 µs** |    **6.8 µs** |     **67.7 µs** |
| hash-wasm          | Wasm            |      314 ns |      625 ns |       4.8 µs |       4.1 µs |       20.6 µs |          160 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      119 ns |      519 ns |       8.5 µs |       8.5 µs |       38.0 µs |          397 µs |
| xxhash-addon       | ⚙️ Native addon |     96.5 ns |      163 ns |       2.3 µs |       2.7 µs |        7.1 µs |         83.8 µs |

## Bun

### XXH64

| Library            | Type            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **29.2 ns** | **34.1 ns** | **93.0 ns** | **3.8 µs** | **71.7 µs** |
| xxhash-wasm        | Wasm            |     14.3 ns |     22.2 ns |     68.8 ns |     3.4 µs |     60.3 µs |
| hash-wasm          | Wasm            |      190 ns |      202 ns |      239 ns |     3.7 µs |     56.0 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      128 ns |      130 ns |      177 ns |     2.8 µs |     42.0 µs |
| xxhash-addon       | ⚙️ Native addon |     77.3 ns |     81.2 ns |      120 ns |     2.7 µs |     41.9 µs |
| Bun.hash           | ⚙️ Built in     |     11.2 ns |     16.4 ns |     54.8 ns |     2.6 µs |     40.6 µs |
| xxhashjs           | JS              |      8.9 µs |      9.7 µs |     13.8 µs |     286 µs |     4623 µs |

### XXH3

| Library            | Type            |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **27.5 ns** | **37.3 ns** | **105 ns** | **4.1 µs** | **65.7 µs** |
| hash-wasm          | Wasm            |      202 ns |      214 ns |     311 ns |     6.2 µs |     95.9 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      120 ns |      143 ns |     484 ns |    22.8 µs |      363 µs |
| xxhash-addon       | ⚙️ Native addon |     65.6 ns |     66.4 ns |    81.4 ns |     1.2 µs |     18.0 µs |
| Bun.hash           | ⚙️ Built in     |     13.5 ns |     14.8 ns |    24.7 ns |     552 ns |      8.3 µs |

### XXH64 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **37.9 ns** |  **117 ns** |   **1.3 µs** |   **1.5 µs** |    **6.6 µs** |     **64.8 µs** |
| xxhash-wasm        | Wasm            |     28.6 ns |     77.4 ns |       1.1 µs |       1.1 µs |        5.2 µs |         57.1 µs |
| hash-wasm          | Wasm            |      331 ns |      607 ns |       2.7 µs |       2.8 µs |        9.5 µs |          105 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      144 ns |      209 ns |       1.6 µs |       1.5 µs |        6.6 µs |         72.0 µs |
| xxhash-addon       | ⚙️ Native addon |      173 ns |      372 ns |       2.1 µs |       2.1 µs |        8.0 µs |         81.1 µs |
| Bun.hash           | ⚙️ Built in     |     15.4 ns |     66.7 ns |       1.1 µs |       1.1 µs |        4.9 µs |         48.5 µs |

### XXH3 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **44.0 ns** |  **142 ns** |   **1.5 µs** |   **1.5 µs** |    **6.7 µs** |     **65.0 µs** |
| hash-wasm          | Wasm            |      354 ns |      746 ns |       3.5 µs |       3.5 µs |       13.1 µs |          133 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      150 ns |      524 ns |       8.3 µs |       8.3 µs |       37.3 µs |          379 µs |
| xxhash-addon       | ⚙️ Native addon |      139 ns |      302 ns |       1.6 µs |       1.6 µs |        5.8 µs |         55.6 µs |
| Bun.hash           | ⚙️ Built in     |     16.9 ns |     36.1 ns |       413 ns |       407 ns |        1.8 µs |         17.5 µs |

## Chromium

### XXH64

| Library            | Type     |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **19.5 ns** | **23.5 ns** | **71.4 ns** | **3.3 µs** | **54.4 µs** |
| xxhash-wasm        | Wasm     |     33.5 ns |     44.9 ns |     95.7 ns |     3.7 µs |     64.5 µs |
| hash-wasm          | Wasm     |      185 ns |      181 ns |      233 ns |     3.8 µs |     57.5 µs |
| xxhashjs           | JS       |      7.8 µs |      8.6 µs |     20.0 µs |     756 µs |    12000 µs |

### XXH3

| Library            | Type     |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **19.0 ns** | **33.7 ns** | **102 ns** | **4.3 µs** | **69.4 µs** |
| hash-wasm          | Wasm     |      203 ns |      216 ns |     326 ns |     6.3 µs |     98.0 µs |

### XXH64 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **63.0 ns** |  **573 ns** |   **8.3 µs** |   **8.7 µs** |   **38.5 µs** |      **385 µs** |
| xxhash-wasm        | Wasm     |      171 ns |      584 ns |       8.7 µs |       8.5 µs |       37.9 µs |          771 µs |
| hash-wasm          | Wasm     |      891 ns |      1.7 µs |      17.5 µs |      17.4 µs |       72.9 µs |         2400 µs |

### XXH3 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **61.0 ns** |  **627 ns** |   **8.7 µs** |   **9.0 µs** |   **40.0 µs** |      **392 µs** |
| hash-wasm          | Wasm     |      854 ns |      1.8 µs |      18.3 µs |      18.4 µs |       75.7 µs |         2650 µs |

## workerd

### XXH64

| Library            | Type     |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **19.4 ns** | **23.2 ns** | **79.6 ns** | **3.9 µs** | **62.5 µs** |
| xxhashjs           | JS       |      9.1 µs |      9.7 µs |     15.2 µs |     380 µs |     5972 µs |

### XXH3

| Library            | Type     |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **20.2 ns** | **35.1 ns** | **118 ns** | **4.8 µs** | **76.3 µs** |

### XXH64 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **50.0 ns** |  **162 ns** |   **1.6 µs** |   **1.7 µs** |    **7.2 µs** |     **71.1 µs** |

### XXH3 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **50.9 ns** |  **227 ns** |   **1.9 µs** |   **2.0 µs** |    **8.7 µs** |     **85.7 µs** |

## Across languages

Native code, next to `@lukeed/xxhash` in Node.

### XXH64

| Library                   | Type      |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------------- | --------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash — Node** | **Wasm**  | **15.9 ns** | **21.7 ns** | **70.0 ns** | **3.3 µs** | **54.4 µs** |
| Blood std — Blood         | ⚙️ Native |      2.5 ns |      7.4 ns |     46.3 ns |     2.6 µs |     42.7 µs |
| std.hash — Zig            | ⚙️ Native |      1.5 ns |      4.9 ns |     28.5 ns |     3.2 µs |     51.1 µs |
| xxHash (C) — Rust         | ⚙️ Native |      3.0 ns |      7.9 ns |     44.0 ns |     2.5 µs |     40.4 µs |
| twox-hash — Rust          | ⚙️ Native |      2.3 ns |      7.6 ns |     43.9 ns |     2.5 µs |     40.5 µs |
| cespare/xxhash — Go       | ⚙️ Native |      3.3 ns |      7.9 ns |     45.0 ns |     2.6 µs |     41.2 µs |

### XXH3

| Library                   | Type      |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------------- | --------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash — Node** | **Wasm**  | **17.6 ns** | **32.1 ns** | **101 ns** | **3.9 µs** | **62.5 µs** |
| std.hash — Zig            | ⚙️ Native |      1.0 ns |      6.1 ns |     3.1 µs |     172 µs |     2749 µs |
| xxHash (C) — Rust         | ⚙️ Native |      1.9 ns |      3.4 ns |    27.3 ns |     1.7 µs |     26.3 µs |
| twox-hash — Rust          | ⚙️ Native |      2.0 ns |      3.2 ns |    20.4 ns |     1.2 µs |     18.7 µs |
| zeebo/xxh3 — Go           | ⚙️ Native |      3.1 ns |      4.2 ns |    15.2 ns |     471 ns |      7.5 µs |
