# Results

Made by `bun run all`. Don't edit this file. The [readme](readme.md) explains the tasks.

- AMD EPYC 9V45 96-Core Processor, 8 CPUs, linux x64
- Load average: 9.6 at the start, 1.4 at the end
- Node 26.15.1, Bun 1.5.0, workerd 2026-07-01, Go 1.27.5, Rust 1.100.0, Zig 0.17.1, Blood 0.0.19, Chromium 153.0.8010.12

Times are medians for one hash, and lower is better. ⚙️ marks native code.

## Node

### XXH64

| Library            | Type            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **15.9 ns** | **21.6 ns** | **69.8 ns** | **3.3 µs** | **54.6 µs** |
| xxhash-wasm        | Wasm            |     33.2 ns |     43.5 ns |     98.1 ns |     3.7 µs |     64.8 µs |
| hash-wasm          | Wasm            |      177 ns |      183 ns |      229 ns |     3.7 µs |     57.5 µs |
| @node-rs/xxhash    | ⚙️ Native addon |     69.1 ns |     74.6 ns |      111 ns |     2.7 µs |     42.0 µs |
| xxhash-addon       | ⚙️ Native addon |     34.2 ns |     37.5 ns |     74.6 ns |     2.7 µs |     41.8 µs |
| xxhashjs           | JS              |      9.6 µs |     10.2 µs |     15.8 µs |     389 µs |     6084 µs |

### XXH3

| Library            | Type            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **17.6 ns** | **31.4 ns** | **98.0 ns** | **3.9 µs** | **62.5 µs** |
| hash-wasm          | Wasm            |      185 ns |      194 ns |      290 ns |     6.2 µs |     96.4 µs |
| @node-rs/xxhash    | ⚙️ Native addon |     72.6 ns |     93.6 ns |      452 ns |    22.8 µs |      362 µs |
| xxhash-addon       | ⚙️ Native addon |     33.0 ns |     33.2 ns |     48.5 ns |     1.2 µs |     17.9 µs |

### XXH64 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **64.7 ns** |  **110 ns** |   **1.3 µs** |   **1.4 µs** |    **5.9 µs** |     **58.7 µs** |
| xxhash-wasm        | Wasm            |     69.1 ns |      123 ns |       1.4 µs |       1.4 µs |        6.2 µs |         67.4 µs |
| hash-wasm          | Wasm            |      286 ns |      453 ns |       3.2 µs |       3.1 µs |       11.5 µs |          113 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      113 ns |      184 ns |       1.7 µs |       1.7 µs |        7.1 µs |         71.6 µs |
| xxhash-addon       | ⚙️ Native addon |     87.3 ns |      301 ns |       2.7 µs |       3.8 µs |       14.2 µs |          107 µs |

### XXH3 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **60.6 ns** |  **136 ns** |   **1.5 µs** |   **1.5 µs** |    **6.8 µs** |     **67.3 µs** |
| hash-wasm          | Wasm            |      257 ns |      456 ns |       4.0 µs |       3.9 µs |       14.5 µs |          137 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      113 ns |      517 ns |       8.4 µs |       8.4 µs |       37.8 µs |          378 µs |
| xxhash-addon       | ⚙️ Native addon |     87.7 ns |      156 ns |       2.9 µs |       2.2 µs |       10.5 µs |         89.0 µs |

### XXH64 of a mixed string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **97.4 ns** |  **539 ns** |  **11.6 µs** |  **12.5 µs** |   **56.1 µs** |      **514 µs** |
| xxhash-wasm        | Wasm            |     83.2 ns |      539 ns |      11.8 µs |      11.8 µs |       48.5 µs |          491 µs |
| hash-wasm          | Wasm            |      310 ns |      844 ns |      13.3 µs |      13.2 µs |       57.0 µs |          631 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      139 ns |      1.3 µs |      28.2 µs |      28.5 µs |        122 µs |         1269 µs |
| xxhash-addon       | ⚙️ Native addon |      122 ns |      631 ns |      12.6 µs |      12.6 µs |       55.4 µs |          595 µs |

### XXH3 of a mixed string

| Library            | Type            |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **110 ns** |  **570 ns** |  **12.0 µs** |  **12.7 µs** |   **57.0 µs** |      **527 µs** |
| hash-wasm          | Wasm            |     312 ns |      944 ns |      14.2 µs |      14.2 µs |       62.0 µs |          649 µs |
| @node-rs/xxhash    | ⚙️ Native addon |     148 ns |      1.8 µs |      37.1 µs |      37.4 µs |        163 µs |         1659 µs |
| xxhash-addon       | ⚙️ Native addon |     122 ns |      582 ns |      11.8 µs |      12.1 µs |       52.3 µs |          564 µs |

## Bun

### XXH64

| Library            | Type            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **27.6 ns** | **32.5 ns** | **87.0 ns** | **3.8 µs** | **66.8 µs** |
| xxhash-wasm        | Wasm            |     14.4 ns |     21.7 ns |     67.1 ns |     3.3 µs |     58.7 µs |
| hash-wasm          | Wasm            |      189 ns |      204 ns |      229 ns |     3.7 µs |     55.6 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      116 ns |      121 ns |      160 ns |     2.8 µs |     41.7 µs |
| xxhash-addon       | ⚙️ Native addon |     64.8 ns |     67.9 ns |      110 ns |     2.7 µs |     41.9 µs |
| Bun.hash           | ⚙️ Built in     |     10.8 ns |     15.6 ns |     53.7 ns |     2.6 µs |     40.5 µs |
| xxhashjs           | JS              |      8.4 µs |      9.1 µs |     12.9 µs |     271 µs |     4205 µs |

### XXH3

| Library            | Type            |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **26.9 ns** | **36.0 ns** | **104 ns** | **4.1 µs** | **66.1 µs** |
| hash-wasm          | Wasm            |      196 ns |      207 ns |     298 ns |     6.2 µs |     96.1 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      119 ns |      136 ns |     479 ns |    22.8 µs |      361 µs |
| xxhash-addon       | ⚙️ Native addon |     64.7 ns |     66.6 ns |    81.3 ns |     1.2 µs |     17.8 µs |
| Bun.hash           | ⚙️ Built in     |     12.9 ns |     14.2 ns |    24.8 ns |     531 ns |      8.3 µs |

### XXH64 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **37.9 ns** |  **115 ns** |   **1.3 µs** |   **1.5 µs** |    **6.6 µs** |     **64.5 µs** |
| xxhash-wasm        | Wasm            |     27.8 ns |     76.3 ns |       1.1 µs |       1.1 µs |        5.1 µs |         56.0 µs |
| hash-wasm          | Wasm            |      318 ns |      553 ns |       2.7 µs |       2.7 µs |        9.3 µs |         95.3 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      143 ns |      203 ns |       1.5 µs |       1.5 µs |        6.5 µs |         70.8 µs |
| xxhash-addon       | ⚙️ Native addon |      143 ns |      325 ns |       2.1 µs |       2.1 µs |        7.8 µs |         80.2 µs |
| Bun.hash           | ⚙️ Built in     |     15.1 ns |     66.1 ns |       1.1 µs |       1.1 µs |        4.9 µs |         48.4 µs |

### XXH3 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **43.0 ns** |  **144 ns** |   **1.5 µs** |   **1.5 µs** |    **6.6 µs** |     **64.9 µs** |
| hash-wasm          | Wasm            |      340 ns |      743 ns |       3.6 µs |       3.5 µs |       12.9 µs |          131 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      149 ns |      524 ns |       8.2 µs |       8.3 µs |       37.2 µs |          378 µs |
| xxhash-addon       | ⚙️ Native addon |      131 ns |      330 ns |       1.5 µs |       1.5 µs |        5.2 µs |         55.4 µs |
| Bun.hash           | ⚙️ Built in     |     16.9 ns |     35.8 ns |       403 ns |       401 ns |        1.7 µs |         16.9 µs |

### XXH64 of a mixed string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **76.1 ns** |  **354 ns** |   **6.4 µs** |   **6.6 µs** |   **29.8 µs** |      **297 µs** |
| xxhash-wasm        | Wasm            |     62.7 ns |      340 ns |       6.2 µs |       6.1 µs |       28.0 µs |          278 µs |
| hash-wasm          | Wasm            |      368 ns |      721 ns |       8.4 µs |       8.5 µs |       35.8 µs |          356 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      183 ns |      511 ns |       7.9 µs |       7.9 µs |       35.0 µs |          354 µs |
| xxhash-addon       | ⚙️ Native addon |      155 ns |      501 ns |       7.7 µs |       7.7 µs |       33.3 µs |          348 µs |
| Bun.hash           | ⚙️ Built in     |     31.4 ns |      315 ns |       6.1 µs |       6.2 µs |       27.5 µs |          278 µs |

### XXH3 of a mixed string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **78.1 ns** |  **381 ns** |   **6.5 µs** |   **6.5 µs** |   **29.8 µs** |      **298 µs** |
| hash-wasm          | Wasm            |      370 ns |      809 ns |       9.6 µs |       9.6 µs |       40.3 µs |          416 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      192 ns |      921 ns |      16.7 µs |      16.7 µs |       75.4 µs |          746 µs |
| xxhash-addon       | ⚙️ Native addon |      153 ns |      510 ns |       7.1 µs |       7.0 µs |       30.2 µs |          316 µs |
| Bun.hash           | ⚙️ Built in     |     24.9 ns |      269 ns |       5.3 µs |       5.2 µs |       23.4 µs |          241 µs |

## Chromium

### XXH64

| Library            | Type     |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **18.6 ns** | **22.6 ns** | **71.0 ns** | **3.4 µs** | **54.4 µs** |
| xxhash-wasm        | Wasm     |     33.2 ns |     43.6 ns |     93.9 ns |     3.8 µs |     64.5 µs |
| hash-wasm          | Wasm     |      181 ns |      181 ns |      231 ns |     3.7 µs |     57.3 µs |
| xxhashjs           | JS       |      7.3 µs |      8.4 µs |     19.1 µs |     744 µs |    11900 µs |

### XXH3

| Library            | Type     |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **18.7 ns** | **33.2 ns** | **102 ns** | **4.3 µs** | **68.5 µs** |
| hash-wasm          | Wasm     |      203 ns |      212 ns |     317 ns |     6.3 µs |     98.0 µs |

### XXH64 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **62.3 ns** |  **600 ns** |   **8.5 µs** |   **8.7 µs** |   **38.5 µs** |      **383 µs** |
| xxhash-wasm        | Wasm     |      167 ns |      549 ns |       8.5 µs |       8.5 µs |       37.9 µs |          771 µs |
| hash-wasm          | Wasm     |      854 ns |      1.7 µs |      17.9 µs |      17.4 µs |       72.9 µs |         2200 µs |

### XXH3 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **59.8 ns** |  **620 ns** |   **8.7 µs** |   **9.0 µs** |   **40.0 µs** |      **400 µs** |
| hash-wasm          | Wasm     |      830 ns |      1.7 µs |      18.3 µs |      18.4 µs |       75.0 µs |         2250 µs |

### XXH64 of a mixed string

| Library            | Type     |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **244 ns** |  **1.3 µs** |  **23.7 µs** |  **23.8 µs** |    **108 µs** |     **1100 µs** |
| xxhash-wasm        | Wasm     |     191 ns |      1.3 µs |      25.0 µs |      24.7 µs |        110 µs |         1767 µs |
| hash-wasm          | Wasm     |     891 ns |      2.6 µs |      36.1 µs |      36.9 µs |        150 µs |         3650 µs |

### XXH3 of a mixed string

| Library            | Type     |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **260 ns** |  **1.3 µs** |  **24.2 µs** |  **24.3 µs** |    **110 µs** |     **1120 µs** |
| hash-wasm          | Wasm     |     891 ns |      2.6 µs |      36.1 µs |      36.9 µs |        157 µs |         3100 µs |

## workerd

### XXH64

| Library            | Type     |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **16.6 ns** | **23.3 ns** | **79.5 ns** | **3.9 µs** | **62.1 µs** |
| xxhashjs           | JS       |      7.6 µs |      8.3 µs |     13.8 µs |     377 µs |     5959 µs |

### XXH3

| Library            | Type     |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **18.8 ns** | **34.3 ns** | **115 ns** | **4.7 µs** | **76.7 µs** |

### XXH64 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **50.3 ns** |  **162 ns** |   **1.5 µs** |   **1.7 µs** |    **7.2 µs** |     **70.8 µs** |

### XXH3 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **49.7 ns** |  **225 ns** |   **1.9 µs** |   **2.0 µs** |    **8.7 µs** |     **85.3 µs** |

### XXH64 of a mixed string

| Library            | Type     |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **151 ns** |  **1.2 µs** |  **23.4 µs** |  **23.4 µs** |    **106 µs** |     **1064 µs** |

### XXH3 of a mixed string

| Library            | Type     |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **160 ns** |  **1.3 µs** |  **23.6 µs** |  **24.0 µs** |    **107 µs** |     **1082 µs** |

## Across languages

Native code, next to `@lukeed/xxhash` in Node.

### XXH64

| Library                   | Type      |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------------- | --------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash — Node** | **Wasm**  | **15.9 ns** | **21.6 ns** | **69.8 ns** | **3.3 µs** | **54.6 µs** |
| Blood std — Blood         | ⚙️ Native |      2.5 ns |      7.4 ns |     44.8 ns |     2.6 µs |     40.9 µs |
| std.hash — Zig            | ⚙️ Native |      1.5 ns |      4.9 ns |     28.3 ns |     3.2 µs |     50.6 µs |
| xxHash (C) — Rust         | ⚙️ Native |      3.0 ns |      7.9 ns |     44.1 ns |     2.5 µs |     40.4 µs |
| twox-hash — Rust          | ⚙️ Native |      2.3 ns |      7.6 ns |     43.9 ns |     2.5 µs |     40.5 µs |
| cespare/xxhash — Go       | ⚙️ Native |      3.3 ns |      7.9 ns |     44.9 ns |     2.6 µs |     41.2 µs |

### XXH3

| Library                   | Type      |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------------- | --------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash — Node** | **Wasm**  | **17.6 ns** | **31.4 ns** | **98.0 ns** | **3.9 µs** | **62.5 µs** |
| std.hash — Zig            | ⚙️ Native |      1.0 ns |      6.0 ns |      3.1 µs |     173 µs |     2750 µs |
| xxHash (C) — Rust         | ⚙️ Native |      1.9 ns |      3.3 ns |     27.3 ns |     1.6 µs |     26.1 µs |
| twox-hash — Rust          | ⚙️ Native |      2.0 ns |      3.2 ns |     20.5 ns |     1.2 µs |     18.6 µs |
| zeebo/xxh3 — Go           | ⚙️ Native |      3.1 ns |      4.2 ns |     15.0 ns |     478 ns |      7.3 µs |
