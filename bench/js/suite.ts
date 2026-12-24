import { h64 } from "xxhashjs";

import { XXHash } from "../../dist/xxhash.js";

export type Data = Uint8Array<ArrayBuffer>;

export type Row = {
  library: string;
  task: string;
  ns: number;
  /** The last hash, so that every program can be checked against the others. */
  digest: string;
};

export type Hash = (data: Data) => bigint | string;

export type Text = (text: string) => bigint | string;

export type Library = {
  library: string;
  xxh64?: Hash;
  xxh3?: Hash;
  text64?: Text;
  text3?: Text;
};

export type Input = {
  data: Data;
  xxhash: WebAssembly.Module;
  extra?: Library[];
  now?: () => Promise<number>;
};

const SIZES = {
  "8 B": 8,
  "64 B": 64,
  "1 KB": 1024,
  "64 KB": 65536,
  "1 MB": 1048576,
};

/**
 * One more than 21845 can be over 64 KB in UTF-8, so some libraries change
 * method.
 */
const LENGTHS = [24, 1000, 21845, 21846, 100000, 1000000];

/** Times every library over the same slices. */
export async function run(input: Input): Promise<Row[]> {
  let { data, extra = [], now = async () => performance.now() } = input;
  let xxhash = new XXHash(input.xxhash);
  let libraries: Library[] = [
    {
      library: "@lukeed/xxhash",
      xxh64: (data) => xxhash.xxh64(data),
      xxh3: (data) => xxhash.xxh3(data),
      text64: (text) => xxhash.xxh64(text),
      text3: (text) => xxhash.xxh3(text),
    },
    ...extra,
    {
      library: "xxhashjs",
      xxh64: (data) => h64(data.buffer, 0).toString(16),
    },
  ];
  let rows: Row[] = [];
  for (let kind of ["xxh64", "xxh3"] as const)
    for (let { library, [kind]: hash } of libraries) {
      if (!hash) continue;
      for (let [name, size] of Object.entries(SIZES)) {
        let count = Math.min(4096, data.length / size);
        let slices = Array.from({ length: count }, (_, n) =>
          data.slice(n * size, (n + 1) * size),
        );
        let ms = await time(now, () => {
          for (let slice of slices) hash(slice);
        });
        let digest = hex(hash(slices[count - 1]));
        let task = `${kind} ${name}`;
        rows.push({ library, task, ns: (ms * 1e6) / count, digest });
      }
    }
  let ascii = new TextDecoder().decode(data.map((byte) => byte & 127));
  let mixed = ascii.replace(/(.{12}).{4}/gs, "$1é漢😀");
  for (let [group, source] of Object.entries({ ascii, mixed }))
    for (let kind of ["text64", "text3"] as const)
      for (let { library, [kind]: hash } of libraries) {
        if (!hash) continue;
        for (let length of LENGTHS) {
          let count = Math.min(4096, Math.floor(source.length / length));
          let texts = Array.from({ length: count }, (_, n) =>
            source.slice(n * length, (n + 1) * length).toWellFormed(),
          );
          let ms = await time(now, () => {
            for (let text of texts) hash(text);
          });
          let digest = hex(hash(texts[count - 1]));
          let task = `${group} ${kind} ${length}`;
          rows.push({ library, task, ns: (ms * 1e6) / count, digest });
        }
      }
  return rows;
}

/**
 * The median of at least 7 samples and 400 ms, after a 200 ms warm-up. Each
 * sample takes about 5 ms, because a browser's clock is only good to 0.1 ms.
 */
async function time(now: () => Promise<number>, call: () => void) {
  let start = await now();
  let calls = 0;
  let warm = 0;
  while (warm < 200) {
    call();
    calls++;
    warm = (await now()) - start;
  }
  let repeat = Math.ceil((calls * 5) / warm);
  let samples: number[] = [];
  let total = 0;
  while (samples.length < 7 || total < 400) {
    let from = await now();
    for (let n = 0; n < repeat; n++) call();
    let ms = (await now()) - from;
    total += ms;
    samples.push(ms / repeat);
  }
  return samples.sort((a, b) => a - b)[samples.length >> 1];
}

function hex(hash: bigint | string) {
  return (typeof hash === "string" ? hash : hash.toString(16)).padStart(
    16,
    "0",
  );
}
