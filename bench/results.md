# Results

Made by `bun run all`. Don't edit this file. The [readme](readme.md) explains the tasks.

- AMD EPYC 9V45 96-Core Processor, 8 CPUs, linux x64
- Load average: 1.2 at the start, 1.5 at the end
- Node 26.15.1, Bun 1.5.0, workerd 2026-07-01, Go 1.27.5, Rust 1.100.0, Zig 0.17.1, Blood 0.0.19, Chromium 153.0.8010.12

Times are medians for one hash, and lower is better. ⚙️ marks native code.

In JavaScript, bytes are a `Uint8Array`. A `Buffer` takes the same time in Node.

## Node

### XXH64 of bytes

| Library            | Type            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **15.8 ns** | **21.6 ns** | **69.1 ns** | **3.3 µs** | **54.2 µs** |
| xxhash-wasm        | Wasm            |     33.7 ns |     43.5 ns |     98.2 ns |     3.7 µs |     63.5 µs |
| hash-wasm          | Wasm            |      178 ns |      184 ns |      231 ns |     3.8 µs |     57.3 µs |
| @node-rs/xxhash    | ⚙️ Native addon |     69.7 ns |     74.0 ns |      112 ns |     2.7 µs |     41.7 µs |
| xxhash-addon       | ⚙️ Native addon |     34.0 ns |     37.2 ns |     74.5 ns |     2.7 µs |     41.5 µs |
| xxhashjs           | JS              |      9.6 µs |     10.3 µs |     15.8 µs |     388 µs |     6071 µs |

### XXH3 of bytes

| Library            | Type            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **17.6 ns** | **31.5 ns** | **96.1 ns** | **3.8 µs** | **62.4 µs** |
| hash-wasm          | Wasm            |      187 ns |      197 ns |      294 ns |     6.2 µs |     95.2 µs |
| @node-rs/xxhash    | ⚙️ Native addon |     72.4 ns |     94.2 ns |      441 ns |    22.7 µs |      361 µs |
| xxhash-addon       | ⚙️ Native addon |     32.7 ns |     33.3 ns |     48.7 ns |     1.2 µs |     17.8 µs |

### XXH64 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **63.2 ns** |  **108 ns** |   **1.3 µs** |   **1.4 µs** |    **5.9 µs** |     **59.1 µs** |
| xxhash-wasm        | Wasm            |     68.1 ns |      122 ns |       1.4 µs |       1.4 µs |        6.2 µs |         67.1 µs |
| hash-wasm          | Wasm            |      263 ns |      423 ns |       3.2 µs |       4.4 µs |       15.5 µs |          115 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      124 ns |      188 ns |       1.7 µs |       1.7 µs |        7.1 µs |         71.7 µs |
| xxhash-addon       | ⚙️ Native addon |     86.9 ns |      198 ns |       3.4 µs |       3.3 µs |       10.0 µs |          111 µs |

### XXH3 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **60.6 ns** |  **137 ns** |   **1.4 µs** |   **1.5 µs** |    **6.8 µs** |     **66.6 µs** |
| hash-wasm          | Wasm            |      281 ns |      499 ns |       9.4 µs |       7.5 µs |       16.5 µs |          135 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      116 ns |      510 ns |       8.4 µs |       8.4 µs |       37.8 µs |          378 µs |
| xxhash-addon       | ⚙️ Native addon |     88.1 ns |      185 ns |       5.1 µs |       2.7 µs |        7.4 µs |         83.2 µs |

### XXH64 of a mixed string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **97.1 ns** |  **539 ns** |  **11.6 µs** |  **12.4 µs** |   **56.2 µs** |      **514 µs** |
| xxhash-wasm        | Wasm            |     81.5 ns |      540 ns |      11.9 µs |      11.9 µs |       48.8 µs |          522 µs |
| hash-wasm          | Wasm            |      321 ns |      885 ns |      13.3 µs |      13.6 µs |       57.3 µs |          618 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      153 ns |      1.3 µs |      28.1 µs |      28.4 µs |        123 µs |         1252 µs |
| xxhash-addon       | ⚙️ Native addon |      118 ns |      767 ns |      12.5 µs |      12.5 µs |       55.4 µs |          586 µs |

### XXH3 of a mixed string

| Library            | Type            |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **108 ns** |  **571 ns** |  **11.7 µs** |  **12.7 µs** |   **56.3 µs** |      **525 µs** |
| hash-wasm          | Wasm            |     332 ns |      952 ns |      18.8 µs |      14.1 µs |       62.0 µs |          661 µs |
| @node-rs/xxhash    | ⚙️ Native addon |     150 ns |      1.8 µs |      36.7 µs |      37.2 µs |        163 µs |         1632 µs |
| xxhash-addon       | ⚙️ Native addon |     122 ns |      581 ns |      11.9 µs |      11.9 µs |       52.2 µs |          554 µs |

## Bun

### XXH64 of bytes

| Library            | Type            |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **28.0 ns** | **32.2 ns** | **87.6 ns** | **3.8 µs** | **67.1 µs** |
| xxhash-wasm        | Wasm            |     13.8 ns |     21.4 ns |     67.6 ns |     3.3 µs |     58.7 µs |
| hash-wasm          | Wasm            |      189 ns |      196 ns |      229 ns |     3.7 µs |     55.5 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      116 ns |      121 ns |      159 ns |     2.8 µs |     41.7 µs |
| xxhash-addon       | ⚙️ Native addon |     63.9 ns |     67.1 ns |      110 ns |     2.7 µs |     41.6 µs |
| Bun.hash           | ⚙️ Built in     |     10.8 ns |     15.4 ns |     53.6 ns |     2.6 µs |     40.5 µs |
| xxhashjs           | JS              |      8.4 µs |      8.9 µs |     12.7 µs |     270 µs |     4240 µs |

### XXH3 of bytes

| Library            | Type            |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | --------------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm**        | **26.6 ns** | **36.2 ns** | **103 ns** | **4.1 µs** | **65.9 µs** |
| hash-wasm          | Wasm            |      201 ns |      207 ns |     309 ns |     6.2 µs |     96.4 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      118 ns |      134 ns |     478 ns |    22.8 µs |      362 µs |
| xxhash-addon       | ⚙️ Native addon |     64.9 ns |     66.6 ns |    82.2 ns |     1.2 µs |     17.9 µs |
| Bun.hash           | ⚙️ Built in     |     12.9 ns |     14.1 ns |    24.7 ns |     530 ns |      7.9 µs |

### XXH64 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **37.5 ns** |  **115 ns** |   **1.3 µs** |   **1.5 µs** |    **6.6 µs** |     **64.6 µs** |
| xxhash-wasm        | Wasm            |     27.6 ns |     75.7 ns |       1.1 µs |       1.1 µs |        5.2 µs |         56.7 µs |
| hash-wasm          | Wasm            |      333 ns |      551 ns |       2.7 µs |       2.7 µs |        9.2 µs |         97.0 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      147 ns |      211 ns |       1.5 µs |       1.5 µs |        6.5 µs |         72.3 µs |
| xxhash-addon       | ⚙️ Native addon |      130 ns |      334 ns |       2.1 µs |       2.1 µs |        7.7 µs |         79.3 µs |
| Bun.hash           | ⚙️ Built in     |     14.9 ns |     66.3 ns |       1.1 µs |       1.1 µs |        4.9 µs |         48.3 µs |

### XXH3 of an ASCII string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **43.2 ns** |  **140 ns** |   **1.4 µs** |   **1.5 µs** |    **6.6 µs** |     **64.6 µs** |
| hash-wasm          | Wasm            |      341 ns |      748 ns |       3.5 µs |       3.5 µs |       12.9 µs |          130 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      154 ns |      524 ns |       8.2 µs |       8.2 µs |       37.0 µs |          379 µs |
| xxhash-addon       | ⚙️ Native addon |      130 ns |      316 ns |       1.5 µs |       1.5 µs |        5.2 µs |         55.7 µs |
| Bun.hash           | ⚙️ Built in     |     16.9 ns |     35.9 ns |       409 ns |       406 ns |        1.8 µs |         17.3 µs |

### XXH64 of a mixed string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **75.6 ns** |  **354 ns** |   **6.3 µs** |   **6.6 µs** |   **29.8 µs** |      **296 µs** |
| xxhash-wasm        | Wasm            |     62.2 ns |      339 ns |       6.2 µs |       6.2 µs |       27.8 µs |          279 µs |
| hash-wasm          | Wasm            |      375 ns |      728 ns |       8.4 µs |       8.4 µs |       35.6 µs |          364 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      183 ns |      510 ns |       7.9 µs |       7.8 µs |       35.0 µs |          356 µs |
| xxhash-addon       | ⚙️ Native addon |      151 ns |      549 ns |       7.7 µs |       7.7 µs |       33.7 µs |          360 µs |
| Bun.hash           | ⚙️ Built in     |     31.3 ns |      313 ns |       6.1 µs |       6.1 µs |       27.9 µs |          280 µs |

### XXH3 of a mixed string

| Library            | Type            |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | --------------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm**        | **78.3 ns** |  **375 ns** |   **6.5 µs** |   **6.6 µs** |   **29.6 µs** |      **298 µs** |
| hash-wasm          | Wasm            |      365 ns |      809 ns |       9.6 µs |       9.5 µs |       40.2 µs |          415 µs |
| @node-rs/xxhash    | ⚙️ Native addon |      189 ns |      921 ns |      16.7 µs |      16.6 µs |       75.4 µs |          755 µs |
| xxhash-addon       | ⚙️ Native addon |      148 ns |      506 ns |       7.0 µs |       7.0 µs |       30.5 µs |          313 µs |
| Bun.hash           | ⚙️ Built in     |     24.9 ns |      269 ns |       5.2 µs |       5.2 µs |       23.4 µs |          240 µs |

## Chromium

### XXH64 of bytes

| Library            | Type     |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **18.5 ns** | **22.6 ns** | **71.8 ns** | **3.3 µs** | **53.8 µs** |
| xxhash-wasm        | Wasm     |     32.3 ns |     42.7 ns |     95.7 ns |     3.7 µs |     64.9 µs |
| hash-wasm          | Wasm     |      178 ns |      181 ns |      231 ns |     3.7 µs |     56.3 µs |
| xxhashjs           | JS       |      8.1 µs |      9.2 µs |     19.8 µs |     738 µs |    11700 µs |

### XXH3 of bytes

| Library            | Type     |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **18.4 ns** | **33.0 ns** | **99.6 ns** | **4.2 µs** | **69.0 µs** |
| hash-wasm          | Wasm     |      199 ns |      212 ns |      319 ns |     6.3 µs |     96.2 µs |

### XXH64 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **61.0 ns** |  **586 ns** |   **8.3 µs** |   **8.7 µs** |   **38.5 µs** |      **385 µs** |
| xxhash-wasm        | Wasm     |      167 ns |      549 ns |       8.5 µs |       8.5 µs |       37.9 µs |          757 µs |
| hash-wasm          | Wasm     |      879 ns |      1.7 µs |      17.9 µs |      17.4 µs |       72.9 µs |         2600 µs |

### XXH3 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **59.8 ns** |  **630 ns** |   **8.7 µs** |   **8.9 µs** |   **40.0 µs** |      **392 µs** |
| hash-wasm          | Wasm     |      830 ns |      1.8 µs |      18.3 µs |      18.1 µs |       74.3 µs |         2250 µs |

### XXH64 of a mixed string

| Library            | Type     |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **244 ns** |  **1.3 µs** |  **23.7 µs** |  **23.8 µs** |    **108 µs** |     **1080 µs** |
| xxhash-wasm        | Wasm     |     191 ns |      1.3 µs |      23.8 µs |      23.8 µs |        108 µs |         1767 µs |
| hash-wasm          | Wasm     |     867 ns |      2.6 µs |      36.8 µs |      35.5 µs |        153 µs |         3000 µs |

### XXH3 of a mixed string

| Library            | Type     |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **256 ns** |  **1.3 µs** |  **24.2 µs** |  **24.3 µs** |    **110 µs** |     **1100 µs** |
| hash-wasm          | Wasm     |     903 ns |      2.7 µs |      36.8 µs |      36.9 µs |        157 µs |         3000 µs |

## workerd

### XXH64 of bytes

| Library            | Type     |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **16.5 ns** | **23.0 ns** | **79.3 ns** | **3.9 µs** | **61.8 µs** |
| xxhashjs           | JS       |      7.6 µs |      8.1 µs |     13.7 µs |     378 µs |     5949 µs |

### XXH3 of bytes

| Library            | Type     |         8 B |        64 B |       1 KB |      64 KB |        1 MB |
| ------------------ | -------- | ----------: | ----------: | ---------: | ---------: | ----------: |
| **@lukeed/xxhash** | **Wasm** | **18.5 ns** | **34.0 ns** | **116 ns** | **4.8 µs** | **76.5 µs** |

### XXH64 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **49.4 ns** |  **160 ns** |   **1.5 µs** |   **1.6 µs** |    **7.1 µs** |     **70.6 µs** |

### XXH3 of an ASCII string

| Library            | Type     |    24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ----------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **49.4 ns** |  **224 ns** |   **1.9 µs** |   **2.0 µs** |    **8.6 µs** |     **84.7 µs** |

### XXH64 of a mixed string

| Library            | Type     |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **142 ns** |  **1.2 µs** |  **23.4 µs** |  **23.2 µs** |    **105 µs** |     **1059 µs** |

### XXH3 of a mixed string

| Library            | Type     |   24 chars | 1,000 chars | 21,845 chars | 21,846 chars | 100,000 chars | 1,000,000 chars |
| ------------------ | -------- | ---------: | ----------: | -----------: | -----------: | ------------: | --------------: |
| **@lukeed/xxhash** | **Wasm** | **172 ns** |  **1.2 µs** |  **23.8 µs** |  **23.7 µs** |    **107 µs** |     **1085 µs** |

## Across languages

Native code, next to `@lukeed/xxhash` in Node.

### XXH64 of bytes

| Library                   | Type      |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------------- | --------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash — Node** | **Wasm**  | **15.8 ns** | **21.6 ns** | **69.1 ns** | **3.3 µs** | **54.2 µs** |
| Blood std — Blood         | ⚙️ Native |      2.5 ns |      7.4 ns |     44.6 ns |     2.6 µs |     40.8 µs |
| std.hash — Zig            | ⚙️ Native |      1.5 ns |      4.9 ns |     28.2 ns |     3.2 µs |     50.6 µs |
| xxHash (C) — Rust         | ⚙️ Native |      3.0 ns |      7.9 ns |     43.9 ns |     2.5 µs |     40.4 µs |
| twox-hash — Rust          | ⚙️ Native |      2.3 ns |      7.6 ns |     43.9 ns |     2.5 µs |     40.5 µs |
| cespare/xxhash — Go       | ⚙️ Native |      3.3 ns |      7.9 ns |     44.9 ns |     2.6 µs |     41.2 µs |

### XXH3 of bytes

| Library                   | Type      |         8 B |        64 B |        1 KB |      64 KB |        1 MB |
| ------------------------- | --------- | ----------: | ----------: | ----------: | ---------: | ----------: |
| **@lukeed/xxhash — Node** | **Wasm**  | **17.6 ns** | **31.5 ns** | **96.1 ns** | **3.8 µs** | **62.4 µs** |
| std.hash — Zig            | ⚙️ Native |      1.0 ns |      6.0 ns |      3.0 µs |     172 µs |     2748 µs |
| xxHash (C) — Rust         | ⚙️ Native |      1.9 ns |      3.3 ns |     27.4 ns |     1.6 µs |     26.2 µs |
| twox-hash — Rust          | ⚙️ Native |      2.0 ns |      3.2 ns |     20.1 ns |     1.2 µs |     18.6 µs |
| zeebo/xxh3 — Go           | ⚙️ Native |      3.0 ns |      4.2 ns |     14.9 ns |     456 ns |      6.9 µs |
