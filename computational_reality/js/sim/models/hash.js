
export class HashModel {
    constructor() {
        this.size = 16;
        this.mode = 'PROBING'; // 'PROBING' or 'CHAINING'
        this.buckets = [];
        this.reset();
    }

    reset() {
        this.buckets = new Array(this.size).fill(null);
        this.collisions = 0;
        this.cycles = 0;
        this.lastAction = null;

        // In chaining mode, buckets hold arrays of values
        if (this.mode === 'CHAINING') {
            this.buckets = this.buckets.map(() => []);
        }
    }

    hash(key) {
        // Simple modulo hash for simulation visualization
        // In reality we want high entropy, but for learning we want collisions to happen visibly.
        return key % this.size;
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'MODE_PROBING':
                this.mode = 'PROBING';
                this.reset();
                return true;
            case 'MODE_CHAINING':
                this.mode = 'CHAINING';
                this.reset();
                return true;
            case 'INSERT':
                const val = action.value || Math.floor(Math.random() * 100);
                const startIdx = this.hash(val);
                this.lastAction = { type: 'INSERT', value: val, start: startIdx, path: [] };

                if (this.mode === 'PROBING') {
                    // Linear Probing
                    let attempt = 0;
                    let idx = startIdx;
                    let inserted = false;

                    while (attempt < this.size) {
                        this.lastAction.path.push(idx);
                        if (this.buckets[idx] === null) {
                            this.buckets[idx] = val;
                            inserted = true;
                            // Cost: 1 cycle per probe (assuming contiguous cache)
                            // Actually 1 miss for first, then hits.
                            this.cycles += 1;
                            break;
                        } else {
                            this.collisions++;
                            this.cycles += 1; // Check next
                            idx = (idx + 1) % this.size;
                            attempt++;
                        }
                    }
                    if (!inserted) {
                        this.lastAction.result = 'FULL';
                    } else {
                        this.lastAction.result = 'OK';
                    }

                } else {
                    // Separate Chaining
                    // Start at bucket
                    this.lastAction.path.push(startIdx);
                    // Insert at head (O(1) logic? No, usually append or check for existence)
                    // Let's assume append for worst case traversal or head for O(1).
                    // BUT: allocation cost!
                    // And if we search, we traverse list.

                    // Simple append simulation
                    this.buckets[startIdx].push(val);

                    // Cost: 
                    // 1. Initial lookup (Hash)
                    // 2. Traversal/Pointer chase?
                    // If just pushing to front, it's fast logic but malloc cost.
                    // If we pretend lists are bad, let's count the metadata overhead/indirect access.
                    this.cycles += 200; // Malloc penalty / Cache line invalidation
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
            buckets: this.buckets,
            mode: this.mode,
            collisions: this.collisions,
            cycles: this.cycles,
            lastAction: this.lastAction
        };
    }
}
