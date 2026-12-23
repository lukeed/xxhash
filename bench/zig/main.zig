const std = @import("std");

var io: std.Io = undefined;
const gpa = std.heap.smp_allocator;

const Task = struct { name: []const u8, size: usize };
const tasks = [_]Task{
    .{ .name = "8 B", .size = 8 },
    .{ .name = "64 B", .size = 64 },
    .{ .name = "1 KB", .size = 1024 },
    .{ .name = "64 KB", .size = 65536 },
    .{ .name = "1 MB", .size = 1048576 },
};

pub fn main(init: std.process.Init) !void {
    io = init.io;
    const args = try init.minimal.args.toSlice(init.arena.allocator());
    const data = try std.Io.Dir.cwd().readFileAlloc(io, args[1], gpa, .unlimited);
    var buffer: [4096]u8 = undefined;
    var file: std.Io.File.Writer = .init(.stdout(), io, &buffer);
    const out = &file.interface;
    inline for (.{ .{ "xxh64", std.hash.XxHash64.hash }, .{ "xxh3", std.hash.XxHash3.hash } }) |kind| {
        for (tasks) |task| {
            const count = @min(4096, data.len / task.size);
            const ns = @as(f64, @floatFromInt(measure(kind[1], data, task.size, count))) / @as(f64, @floatFromInt(count));
            const digest = once(kind[1], data, task.size, count);
            try out.print("{s} {s}\t{d}\t{x:0>16}\n", .{ kind[0], task.name, ns, digest });
        }
    }
    try out.flush();
}

fn once(comptime hash: anytype, data: []const u8, size: usize, count: usize) u64 {
    var digest: u64 = 0;
    for (0..count) |n| {
        digest = hash(0, data[n * size ..][0..size]);
        std.mem.doNotOptimizeAway(digest);
    }
    return digest;
}

fn now() u64 {
    return @intCast(std.Io.Clock.awake.now(io).nanoseconds);
}

fn measure(comptime hash: anytype, data: []const u8, size: usize, count: usize) u64 {
    const start = now();
    while (true) {
        _ = once(hash, data, size, count);
        if (now() - start >= 200_000_000) break;
    }
    var samples: [1000]u64 = undefined;
    var n: usize = 0;
    var total: u64 = 0;
    while (n < 7 or (total < 400_000_000 and n < samples.len)) : (n += 1) {
        const from = now();
        _ = once(hash, data, size, count);
        samples[n] = now() - from;
        total += samples[n];
    }
    std.mem.sort(u64, samples[0..n], {}, std.sort.asc(u64));
    return samples[n / 2];
}
