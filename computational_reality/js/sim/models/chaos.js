
export class ChaosModel {
    constructor() {
        this.reset('SMALL');
    }

    reset(mode = 'SMALL') {
        this.mode = mode;
        this.cycle = 0;
        this.steps = 0;
        this.hits = 0;
        this.misses = 0;

        // Config: Cache Limit = 8 items
        this.cacheSize = 8;
        this.cache = []; // LRU: 0 is oldest, length-1 is newest

        this.graphSize = mode === 'SMALL' ? 8 : 32;
        this.current = 0;

        // Pre-fill cache with first items for fairness? 
        // No, start empty to show warm-up, or full of randoms?
        // Let's start cold.

        this.msg = "Ready. Cache Size: 8.";
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP':
                this.step();
                return true;
            case 'RESET_SMALL':
                this.reset('SMALL');
                this.msg = "Mode: Fits in Cache (N=8)";
                return true;
            case 'RESET_LARGE':
                this.reset('LARGE');
                this.msg = "Mode: Cache Thrashing (N=32)";
                return true;
        }
        return false;
    }

    step() {
        this.steps++;

        // Random Walk: Pick a random next node (0..N-1)
        // Ideally connected, but in a "Collapsed Structure" (Random Graph), 
        // any node could be connected to any node.
        const next = Math.floor(Math.random() * this.graphSize);
        this.current = next;

        // Check Cache
        const idx = this.cache.indexOf(next);
        let cost = 0;
        let result = "";

        if (idx !== -1) {
            // HIT
            this.hits++;
            cost = 1;
            result = "HIT";
            // Update LRU: Remove and push to end
            this.cache.splice(idx, 1);
            this.cache.push(next);
        } else {
            // MISS
            this.misses++;
            cost = 100; // DRAM Latency
            result = "MISS";
            // Add to cache
            this.cache.push(next);
            // Evict if full
            if (this.cache.length > this.cacheSize) {
                this.cache.shift(); // Remove oldest
            }
        }

        this.cycle += cost;
        const rate = Math.round((this.hits / this.steps) * 100);
        this.msg = `Visited Node ${next}. ${result}! (+${cost} cycles). Hit Rate: ${rate}%`;
    }

    get state() {
        return {
            mode: this.mode,
            cycle: this.cycle,
            hits: this.hits,
            misses: this.misses,
            total: this.steps,
            cache: this.cache, // List of IDs in cache
            current: this.current,
            graphSize: this.graphSize,
            cacheSize: this.cacheSize,
            msg: this.msg
        };
    }
}
