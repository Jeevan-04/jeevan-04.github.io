
export class SideChannelModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.secret = 3; // The secret value we want to steal (0-7)
        this.cache = new Set(); // Addresses currently cached

        this.msg = "Cache is clean. No secrets leaked yet.";
        this.probes = []; // History of measurements
        this.leaked = false;
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }
        if (action && action.type === 'SPECULATE') {
            this.speculate();
            return true;
        }
        if (action && action.type === 'MEASURE') {
            this.measure(action.addr);
            return true;
        }
        return false;
    }

    speculate() {
        // "The CPU speculatively accesses array[secret]"
        // This simulates a victim process or speculative window touching the secret dependent address.
        // It leaves a footprint in the cache.
        this.cache.add(this.secret);
        this.msg = "CPU executed speculative code. Cache state changed.";
        this.leaked = true;
    }

    measure(addr) {
        // Attacker measures access time to probe_array[addr]
        const hit = this.cache.has(addr);
        const time = hit ? 1 : 100;
        const result = hit ? "FAST (HIT)" : "SLOW (MISS)";

        this.msg = `Accessing Index ${addr}... Time: ${time} cycles. Result: ${result}`;

        // Record probe
        this.probes.unshift({ addr, time, hit });
        if (this.probes.length > 8) this.probes.pop();
    }

    get state() {
        return {
            secret: this.secret, // Exposed for debug viz, but "hidden" in logic
            cache: Array.from(this.cache),
            probes: this.probes,
            msg: this.msg,
            leaked: this.leaked
        };
    }
}
