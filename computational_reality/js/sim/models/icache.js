
export class ICacheModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.pc = 0;
        this.blockSize = 4; // 4 Instructions per Cache Line
        this.cacheSize = 4; // Only 4 cache lines! Small capacity.
        this.cache = []; // List of block tags

        this.cycles = 0;
        this.instructions = 0;
        this.misses = 0;

        this.mode = 'IDLE'; // LINEAR | SPAGHETTI
        this.msg = "CPU Idle. Select a Code Pattern.";
        this.logs = [];
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }
        if (action && action.type === 'STEP_LINEAR') {
            this.execute(this.pc + 1);
            this.mode = 'LINEAR';
            return true;
        }
        if (action && action.type === 'STEP_JUMP') {
            // Jump to a far random location (simulating a cold function call)
            const target = Math.floor(Math.random() * 1000);
            this.execute(target);
            this.mode = 'SPAGHETTI';
            return true;
        }
        return false;
    }

    execute(targetPc) {
        this.pc = targetPc;
        this.instructions++;

        // Check Cache
        const blockTag = Math.floor(this.pc / this.blockSize);
        const hit = this.cache.includes(blockTag);

        let cost = 1; // Execute cost
        let result = "HIT";

        if (hit) {
            this.msg = `PC ${this.pc}: I-Cache HIT. Executing...`;
        } else {
            this.misses++;
            cost += 10; // Fetch latency
            result = "MISS";
            this.msg = `PC ${this.pc}: I-Cache MISS. Stalling to fetch Block ${blockTag}...`;

            // Update Cache (FIFO/LRU-ish - just append and shift)
            this.cache.push(blockTag);
            if (this.cache.length > this.cacheSize) this.cache.shift();
        }

        this.cycles += cost;
        this.logs.unshift({ pc: this.pc, result, cost });
        if (this.logs.length > 5) this.logs.pop();
    }

    get state() {
        return {
            pc: this.pc,
            cache: this.cache,
            cycles: this.cycles,
            stats: {
                ipc: this.cycles > 0 ? (this.instructions / this.cycles).toFixed(2) : "0.00",
                missRate: this.instructions > 0 ? Math.round((this.misses / this.instructions) * 100) + "%" : "0%"
            },
            msg: this.msg,
            logs: this.logs
        };
    }
}
