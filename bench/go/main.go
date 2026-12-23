package main

import (
	"encoding/json"
	"fmt"
	"os"
	"slices"
	"time"

	"github.com/cespare/xxhash/v2"
	"github.com/zeebo/xxh3"
)

type row struct {
	Library string  `json:"library"`
	Task    string  `json:"task"`
	Ns      float64 `json:"ns"`
	Digest  string  `json:"digest"`
}

func main() {
	data, err := os.ReadFile(os.Args[1])
	must(err)
	rows := []row{}
	for _, l := range []struct {
		library, kind string
		hash          func([]byte) uint64
	}{{"cespare/xxhash", "xxh64", xxhash.Sum64}, {"zeebo/xxh3", "xxh3", xxh3.Hash}} {
		for _, t := range []struct {
			name string
			size int
		}{{"8 B", 8}, {"64 B", 64}, {"1 KB", 1024}, {"64 KB", 65536}, {"1 MB", 1048576}} {
			count := min(4096, len(data)/t.size)
			var digest uint64
			ns := measure(func() {
				for n := range count {
					digest = l.hash(data[n*t.size : (n+1)*t.size])
				}
			})
			rows = append(rows, row{l.library, l.kind + " " + t.name, ns / float64(count), fmt.Sprintf("%016x", digest)})
		}
	}
	must(json.NewEncoder(os.Stdout).Encode(rows))
}

func measure(call func()) float64 {
	for start := time.Now(); ; {
		call()
		if time.Since(start) >= 200*time.Millisecond {
			break
		}
	}
	samples := []time.Duration{}
	total := time.Duration(0)
	for len(samples) < 7 || (total < 400*time.Millisecond && len(samples) < 1000) {
		start := time.Now()
		call()
		took := time.Since(start)
		samples = append(samples, took)
		total += took
	}
	slices.Sort(samples)
	return float64(samples[len(samples)/2])
}

func must(err error) {
	if err != nil {
		panic(err)
	}
}
