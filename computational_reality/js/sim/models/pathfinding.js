
export class PathfindingModel {
    constructor() {
        this.reset('GRID');
    }

    reset(mode = 'GRID') {
        this.mode = mode;
        this.cycle = 0;
        this.nodes = [];
        this.queue = [];
        this.visited = new Set();
        this.current = null;
        this.msg = "Ready.";
        this.finished = false;

        // Create 16 nodes
        for (let i = 0; i < 16; i++) {
            this.nodes.push({ id: i, neighbors: [] });
        }

        // Build Graph
        if (mode === 'GRID') {
            // 4x4 Grid. 
            // Memory Layout: 0,1,2,3, 4,5,6,7...
            // Neighbors of 5 are 4,6(close) and 1,9(close-ish).
            for (let i = 0; i < 16; i++) {
                const r = Math.floor(i / 4);
                const c = i % 4;
                if (c > 0) this.addEdge(i, i - 1); // Left
                if (c < 3) this.addEdge(i, i + 1); // Right
                if (r > 0) this.addEdge(i, i - 4); // Up
                if (r < 3) this.addEdge(i, i + 4); // Down
            }
        } else {
            // RANDOM Small World
            // Neighbors are scattered.
            // Ensure connectivity by building a random tree first, then adding noise
            // actually deterministic random for reproducibility
            const randLinks = [
                [0, 15], [0, 8], [1, 12], [2, 7], [3, 14], [4, 10], [5, 11], [6, 13],
                [7, 9], [8, 2], [9, 0], [10, 5], [11, 1], [12, 3], [13, 4], [14, 6], [15, 8]
            ];
            randLinks.forEach(([a, b]) => this.addEdge(a, b));
        }

        // Start BFS at 0
        this.queue.push(0);
        this.visited.add(0);
        this.msg = "Starting BFS at Node 0...";
    }

    addEdge(from, to) {
        if (!this.nodes[from].neighbors.includes(to)) {
            this.nodes[from].neighbors.push(to);
        }
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP':
                if (!this.finished) this.step();
                return true;
            case 'RESET_GRID':
                this.reset('GRID');
                this.msg = "Mode: Grid (Locality Preserved)";
                return true;
            case 'RESET_RANDOM':
                this.reset('RANDOM');
                this.msg = "Mode: Random Graph (Pointer Chaos)";
                return true;
        }
        return false;
    }

    step() {
        if (this.queue.length === 0) {
            this.finished = true;
            this.msg = `Finished. Total Cycles: ${this.cycle}`;
            return;
        }

        const nodeId = this.queue.shift();
        this.current = nodeId;

        // Analyze Neighbors
        const neighbors = this.nodes[nodeId].neighbors;

        let stepCost = 0;
        let details = "";

        if (this.mode === 'GRID') {
            // Grid access is mostly predictable/close.
            // Base cost 5 cycles (L1/L2)
            stepCost = 5;
            details = " (Local Access)";
        } else {
            // Random access is TLB Thrash.
            // Base cost 100 cycles per neighbor fetch?
            // Let's say 50 per node expansion.
            stepCost = 50;
            details = " (TLB Miss / DRAM Latency)";
        }

        neighbors.forEach(n => {
            if (!this.visited.has(n)) {
                this.visited.add(n);
                this.queue.push(n);
            }
        });

        this.cycle += stepCost;
        this.msg = `Visiting Node ${nodeId}. Neighbors: [${neighbors.join(',')}]. +${stepCost} cycles${details}`;

        if (this.visited.size === this.nodes.length && this.queue.length === 0) {
            this.finished = true;
            this.msg = `Graph Explored. Total Cycles: ${this.cycle}`;
        }
    }

    get state() {
        return {
            mode: this.mode,
            cycle: this.cycle,
            nodes: this.nodes,
            current: this.current,
            visited: Array.from(this.visited),
            queue: this.queue,
            msg: this.msg,
            finished: this.finished
        };
    }
}
