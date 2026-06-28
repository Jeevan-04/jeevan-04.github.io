
export class ListModel {
    constructor() {
        this.size = 10;
        this.mode = 'ARRAY'; // 'ARRAY' or 'LIST'
        this.nodes = [];
        this.reset();
    }

    reset() {
        this.nodes = [];
        this.currentIndex = -1; // Not started
        this.totalCycles = 0;
        this.finished = false;

        // Initialize Memory Layout
        if (this.mode === 'ARRAY') {
            // Contiguous: 0, 1, 2...
            for (let i = 0; i < this.size; i++) {
                this.nodes.push({ value: i, addr: 0x1000 + (i * 4), next: i + 1 });
            }
        } else {
            // Scattered: Random addresses
            // We'll simulate "Random" by just shuffling the visual order but logically linking them 0->1->2
            // For the model, we care about "Distance".
            // Let's generate random addresses.
            for (let i = 0; i < this.size; i++) {
                // Random jump between 0x1000 and 0x9000
                const randomAddr = 0x1000 + Math.floor(Math.random() * 0x8000);
                this.nodes.push({ value: i, addr: randomAddr, next: i + 1 });
            }
        }
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'MODE_ARRAY':
                this.mode = 'ARRAY';
                this.reset();
                return true;
            case 'MODE_LIST':
                this.mode = 'LIST';
                this.reset();
                return true;
            case 'STEP':
                if (this.finished) return false;

                this.currentIndex++;

                // Calculate Cost
                let cost = 1; // Base cost (L1 Hit)

                if (this.mode === 'LIST') {
                    // Simulate Cache Miss Penalty
                    // In a real list, you don't know WHERE the next node is.
                    // It's a pointer chase.
                    cost = 200; // DRAM Latency
                } else {
                    // Array. Prefetcher predicts this.
                    cost = 1;
                }

                this.totalCycles += cost;

                if (this.currentIndex >= this.size - 1) {
                    this.finished = true;
                }
                return true;
            case 'RESET':
                this.reset();
                return true;
        }
        return false;
    }

    get state() {
        return {
            nodes: this.nodes,
            mode: this.mode,
            currentIndex: this.currentIndex,
            totalCycles: this.totalCycles,
            finished: this.finished
        };
    }
}
