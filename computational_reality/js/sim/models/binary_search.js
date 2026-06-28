
export class BinarySearchModel {
    constructor() {
        this.reset('LINEAR', 64);
    }

    reset(mode = 'LINEAR', size = 64) {
        this.mode = mode;
        this.size = size;
        this.cycle = 0;
        this.steps = 0;
        this.found = false;
        this.target = Math.floor(Math.random() * size);

        // Items (just numbers)
        this.items = [];
        for (let i = 0; i < size; i++) this.items.push(i);

        // State for Binary Search
        this.low = 0;
        this.high = size - 1;
        this.mid = -1;

        // State for Linear Search
        this.currentIndex = 0;

        this.history = [];
        this.msg = `Ready. Target: ${this.target}`;
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP':
                if (!this.found) this.step();
                return true;
            case 'RESET_LINEAR_SMALL':
                this.reset('LINEAR', 16);
                this.msg = "Mode: Linear Scan (Small N=16)";
                return true;
            case 'RESET_BINARY_SMALL':
                this.reset('BINARY', 16);
                this.msg = "Mode: Binary Search (Small N=16)";
                return true;
            case 'RESET_LINEAR_LARGE':
                this.reset('LINEAR', 256);
                this.msg = "Mode: Linear Scan (Large N=256)";
                return true;
            case 'RESET_BINARY_LARGE':
                this.reset('BINARY', 256);
                this.msg = "Mode: Binary Search (Large N=256)";
                return true;
        }
        return false;
    }

    step() {
        this.steps++;
        let cost = 0;

        if (this.mode === 'LINEAR') {
            // Linear Scan
            // Cost: 1 cycle (Prefetcher friendly)
            cost = 1;
            this.history.push({ idx: this.currentIndex, type: 'scan' });

            if (this.items[this.currentIndex] === this.target) {
                this.found = true;
                this.msg = `Found ${this.target} at index ${this.currentIndex}.`;
            } else {
                this.currentIndex++;
                // Boundary check
                if (this.currentIndex >= this.size) this.found = true;
            }
        } else {
            // Binary Search
            // Cost: 20 cycles (Branch Mispredict + Potential Cache Miss on random jump)
            // It's expensive to jump around!
            cost = 20;

            if (this.low > this.high) {
                this.found = true;
                this.msg = "Target not found.";
                return;
            }

            this.mid = Math.floor((this.low + this.high) / 2);
            this.history.push({ idx: this.mid, type: 'jump' });

            const val = this.items[this.mid];
            if (val === this.target) {
                this.found = true;
                this.msg = `Found ${this.target} at index ${this.mid}.`;
            } else if (val < this.target) {
                this.low = this.mid + 1;
            } else {
                this.high = this.mid - 1;
            }
        }

        this.cycle += cost;
        if (this.found) {
            this.msg += ` Total Cycles: ${this.cycle}`;
        }
    }

    get state() {
        return {
            mode: this.mode,
            size: this.size,
            cycle: this.cycle,
            steps: this.steps,
            target: this.target,
            current: this.mode === 'LINEAR' ? this.currentIndex : this.mid,
            low: this.low,
            high: this.high,
            msg: this.msg,
            history: this.history,
            found: this.found
        };
    }
}
