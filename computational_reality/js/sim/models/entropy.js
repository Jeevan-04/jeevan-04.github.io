
export class EntropyModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.owner = 'USER';
        this.cache = new Set(); // Simple set of "warmed" pages/lines
        this.cacheSize = 10;
        this.cycle = 0;
        this.history = []; // { phase: 'USER'|'OS'|'WARMING', cost: N }
        this.userProgress = 0;
        this.msg = "User Program Running. Cache is WARM.";

        // Pre-warm user cache
        for (let i = 0; i < this.cacheSize; i++) {
            this.cache.add(`U${i}`);
        }
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP_USER':
                this.stepUser();
                return true;
            case 'INTERRUPT':
                this.interrupt();
                return true;
            case 'RESET':
                this.reset();
                return true;
        }
        return false;
    }

    stepUser() {
        // User program tries to access its working set
        // Address loop 0..9
        const addr = `U${this.userProgress % 10}`;
        this.userProgress++;

        let cost = 1;
        let phase = 'USER';

        if (this.owner === 'OS') {
            // Context Switch Back!
            this.owner = 'USER';
            this.msg = "Context Switch: USER Restored.";
            // We don't execute yet, just switch? No, let's execute.
        }

        if (this.cache.has(addr)) {
            // Hit
            cost = 1;
        } else {
            // Miss (Cold Start / Re-warming)
            cost = 50;
            phase = 'WARMING';
            this.cache.add(addr);
            if (this.cache.size > this.cacheSize) {
                // Evict random
                const it = this.cache.values();
                this.cache.delete(it.next().value);
            }
        }

        this.cycle += cost;
        this.history.push({
            phase: phase,
            cost: cost,
            owner: 'USER'
        });

        if (this.history.length > 50) this.history.shift();

        this.msg = `User executes ${addr}. Cost: ${cost} cycles.`;
    }

    interrupt() {
        // OS Takes over
        this.owner = 'OS';
        this.msg = "INTERRUPT! OS is running tasks...";

        // OS thrashes the cache
        // It runs for fixed 'time', accessing 'OS' pages
        const duration = 5; // 5 steps of OScode
        for (let i = 0; i < duration; i++) {
            const osAddr = `OS${Math.floor(Math.random() * 100)}`;
            this.cache.add(osAddr);
            if (this.cache.size > this.cacheSize) {
                // Determine victim. Simple FIFO/Random implementation of Set iteration
                const first = this.cache.values().next().value;
                this.cache.delete(first);
            }

            this.cycle += 10; // OS ops cost time too
            this.history.push({
                phase: 'OS',
                cost: 10,
                owner: 'OS'
            });
        }
        if (this.history.length > 50) this.history.splice(0, this.history.length - 50);

        this.msg = "OS Finished. Cache is Polluted.";
    }

    get state() {
        return {
            owner: this.owner,
            cache: Array.from(this.cache),
            history: this.history,
            msg: this.msg
        };
    }
}
