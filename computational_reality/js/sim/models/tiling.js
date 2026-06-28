
export class TilingModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.size = 16; // 16x16 matrix
        this.x = 0;
        this.y = 0;
        this.mode = 'IDLE';
        this.history = []; // {x, y, hit}
        this.hits = 0;
        this.misses = 0;
        this.msg = "Choose an algorithm.";
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }
        if (action && action.type === 'RUN_NAIVE') {
            this.mode = 'NAIVE';
            this.runAllNaive();
            return true;
        }
        if (action && action.type === 'RUN_TILED') {
            this.mode = 'TILED';
            this.runAllTiled();
            return true;
        }
        return false;
    }

    // Measure "Cache Affinity" slightly abstractly.
    // Assume cache line holds 4 elements. Elements stored Row-Major.
    // Access (r, c) -> Address = r*width + c.
    // Block = Address / 4.

    access(r, c) {
        const addr = r * this.size + c;
        const block = Math.floor(addr / 4);

        // Simple 1-block temporal locality for visualization
        // If we just accessed this block, it's a hit.
        const hit = (block === this.lastBlock);
        this.lastBlock = block;

        if (hit) this.hits++; else this.misses++;
        this.history.push({ r, c, hit });
    }

    runAllNaive() {
        // Column-major traversal on Row-major data (The classic blunder)
        this.history = [];
        this.lastBlock = -1;
        this.hits = 0;
        this.misses = 0;

        for (let c = 0; c < this.size; c++) {
            for (let r = 0; r < this.size; r++) {
                this.access(r, c);
            }
        }
        this.msg = "Naive (Column-Major scan): Constant Cache Misses.";
    }

    runAllTiled() {
        // Tiled traversal (4x4 blocks)
        this.history = [];
        this.lastBlock = -1;
        this.hits = 0;
        this.misses = 0;

        const B = 4;
        for (let rr = 0; rr < this.size; rr += B) {
            for (let cc = 0; cc < this.size; cc += B) {
                // Inner loops
                for (let r = rr; r < rr + B; r++) {
                    for (let c = cc; c < cc + B; c++) {
                        this.access(r, c);
                    }
                }
            }
        }
        this.msg = "Tiled (Blocked scan): High Cache Reuse.";
    }

    get state() {
        return {
            history: this.history, // Full path to animate
            hits: this.hits,
            misses: this.misses,
            msg: this.msg
        };
    }
}
