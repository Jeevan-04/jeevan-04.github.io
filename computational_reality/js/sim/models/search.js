
export class SearchModel {
    constructor() {
        this.reset('ARRAY');
    }

    reset(mode = 'ARRAY') {
        this.mode = mode;
        this.cycle = 0;
        this.currentIndex = 0;
        this.found = false;

        // Data Size
        this.size = 20;
        // Target is always at the end to force Full Scan
        this.target = 999;

        // Items
        // In Array mode: addresses are 0x1000, 0x1004, 0x1008...
        // In Linked mode: addresses are 0x1000, 0x8000, 0x2040... (Scattered)
        this.items = [];
        for (let i = 0; i < this.size; i++) {
            this.items.push({
                val: i,
                addr: mode === 'ARRAY' ? 0x1000 + (i * 4) : 0x1000 + Math.floor(Math.random() * 0xF000)
            });
        }

        this.history = [];
        this.msg = "Ready.";
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP':
                if (!this.found && this.currentIndex < this.size) this.step();
                return true;
            case 'RESET_ARRAY':
                this.reset('ARRAY');
                this.msg = "Mode: Contiguous Array (Prefetch Friendly)";
                return true;
            case 'RESET_LINKED':
                this.reset('LINKED');
                this.msg = "Mode: Linked List (Pointer Chase)";
                return true;
        }
        return false;
    }

    step() {
        this.cycle++;

        const item = this.items[this.currentIndex];

        // Cost Calculation
        // Array: 1 cycle (L1 hit / Prefetched)
        // Linked: 20 cycles (L3/RAM Latency)
        const cost = this.mode === 'ARRAY' ? 1 : 20;

        this.cycle += (cost - 1); // Add penalty

        this.history.push({
            index: this.currentIndex,
            addr: item.addr,
            cost: cost
        });

        // Check value
        if (item.val === this.target) {
            this.found = true;
            this.msg = `Found target! Total Cycles: ${this.cycle}`;
        } else {
            this.currentIndex++;
            if (this.currentIndex >= this.size) {
                this.found = true; // End
                this.msg = `Not Found. Scanned ${this.size} items. Cycles: ${this.cycle}`;
            } else {
                this.msg = `Scanning [${this.currentIndex}] at 0x${item.addr.toString(16)}... (Cost: ${cost})`;
            }
        }
    }

    get state() {
        return {
            mode: this.mode,
            cycle: this.cycle,
            currentIndex: this.currentIndex,
            items: this.items,
            history: this.history,
            msg: this.msg,
            finished: this.found
        };
    }
}
