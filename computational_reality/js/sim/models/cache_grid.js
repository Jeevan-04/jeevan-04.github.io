/*
 * CACHE_GRID.JS - Model for The Cache Line
 *
 * State:
 * - memory: Array of "Bytes" (0..255). We simulate a small chunk, maybe 256 bytes (4 lines).
 * - lastAccess: { address: number, size: number }
 * - loadedLine: number (The cache line index currently "hot")
 * - wasteMetric: number (Accumulated waste bytes)
 *
 * Logic:
 * - When user reads Address X, we load the entire Line (X / 64).
 * - If Line was not loaded, we pay latency.
 * - We count "Used" bytes vs "Wasted" bytes (transferred but not asked for).
 */

export class CacheGridModel {
    constructor() {
        this.LINE_SIZE = 16;
        this.totalSlots = 64;

        this.state = {
            waste: 0,
            transfers: 0,
            highlightedSlots: [],
            fetchedSlots: []
        };

        this.accessHistory = [];
        this.subscribers = [];
    }

    reset() {
        this.state.waste = 0;
        this.state.transfers = 0;
        this.state.highlightedSlots = [];
        this.state.fetchedSlots = [];
        this.notify();
    }

    step() {
        // No auto-step
    }

    // Action: Read stride-1 (Sequential) or stride-N (Random/Gap)
    read(stride) {
        // Clear previous visual state
        this.state.highlightedSlots = [];
        this.state.fetchedSlots = [];

        // Simulate reading 4 items...
        let requested = [];
        for (let i = 0; i < 4; i++) {
            let addr = (i * stride) % this.totalSlots;
            requested.push(addr);
        }

        this.state.highlightedSlots = requested;

        // Calculate what lines were fetched
        let linesFetched = new Set();
        requested.forEach(addr => {
            let lineIdx = Math.floor(addr / this.LINE_SIZE);
            linesFetched.add(lineIdx);
        });

        // Determine fetched slots
        this.state.fetchedSlots = [];
        linesFetched.forEach(lineIdx => {
            let start = lineIdx * this.LINE_SIZE;
            for (let i = 0; i < this.LINE_SIZE; i++) {
                this.state.fetchedSlots.push(start + i);
            }
        });

        // Calculate metrics
        let transferredItems = linesFetched.size * this.LINE_SIZE;
        let payloadItems = 4;

        this.state.transfers = transferredItems;
        this.state.waste = transferredItems - payloadItems;

        this.notify();
    }

    subscribe(callback) {
        this.subscribers.push(callback);
    }

    notify() {
        this.subscribers.forEach(cb => cb(this));
    }
}
