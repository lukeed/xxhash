use std::{hint::black_box, time::Instant};

use serde_json::{Value, json};
use twox_hash::{XxHash3_64, XxHash64};
use xxhash_c::{xxh3_64, xxh64};

const SIZES: [(&str, usize); 5] =
    [("8 B", 8), ("64 B", 64), ("1 KB", 1024), ("64 KB", 65536), ("1 MB", 1048576)];

fn main() {
    let path = std::env::args().nth(1).expect("data file");
    let data = std::fs::read(path).unwrap();
    let mut rows = Vec::new();
    run(&mut rows, &data, "xxHash (C)", "xxh64", |slice| xxh64(slice, 0));
    run(&mut rows, &data, "xxHash (C)", "xxh3", xxh3_64);
    run(&mut rows, &data, "twox-hash", "xxh64", |slice| XxHash64::oneshot(0, slice));
    run(&mut rows, &data, "twox-hash", "xxh3", XxHash3_64::oneshot);
    println!("{}", serde_json::to_string(&rows).unwrap());
}

fn run(rows: &mut Vec<Value>, data: &[u8], library: &str, kind: &str, hash: impl Fn(&[u8]) -> u64) {
    for (name, size) in SIZES {
        let count = (data.len() / size).min(4096);
        let slices: Vec<&[u8]> = data.chunks_exact(size).take(count).collect();
        let ns = measure(|| {
            for slice in &slices {
                black_box(hash(black_box(slice)));
            }
        });
        let digest = format!("{:016x}", hash(slices[count - 1]));
        rows.push(json!({ "library": library, "task": format!("{kind} {name}"), "ns": ns / count as f64, "digest": digest }));
    }
}

fn measure(mut call: impl FnMut()) -> f64 {
    let start = Instant::now();
    loop {
        call();
        if start.elapsed().as_millis() >= 200 {
            break;
        }
    }
    let mut samples = Vec::new();
    let mut total = 0.0;
    while samples.len() < 7 || (total < 4e8 && samples.len() < 1000) {
        let from = Instant::now();
        call();
        let ns = from.elapsed().as_nanos() as f64;
        samples.push(ns);
        total += ns;
    }
    samples.sort_by(f64::total_cmp);
    samples[samples.len() / 2]
}
