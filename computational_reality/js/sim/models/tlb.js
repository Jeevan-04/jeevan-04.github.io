/*
 * TLB.JS - Model for Translation Lookaside Buffer
 *
 * State:
 * - tlb: Array of {vpn, ppn} entries (Size ~ 4)
 * - pageTable: Map of VPN -> PPN (The "Full" map in RAM)
 * - lastAccess: {vpn, ppn, type}
 * - stats: {hits, misses, walks}
 *
 * Logic:
 * - User requests Virtual Address.
 * - Split into VPN (Page Number) and Offset.
 * - Check TLB for VPN.
 * - If Miss: "Walk" to Page Table (High Latency), Load into TLB (Evict old), then Hit.
 */

export class TlbModel {
    constructor() {
        this.TLB_SIZE = 4;
        this.state = {};
        this.subscribers = [];
        this.reset();
    }

    reset() {
        this.state = {
            tlb: [],
            stats: { hits: 0, misses: 0 },
            lastAction: null
        };

        // Initialize Page Table with some random mappings
        this.pageTable = {};
        for (let i = 0; i < 20; i++) {
            this.pageTable[i] = Math.floor(Math.random() * 999);
        }

        this.notify();
    }

    step() { }

    access(virtualPageNumber) {
        // Check TLB
        const entryIndex = this.state.tlb.findIndex(e => e.vpn === virtualPageNumber);

        if (entryIndex !== -1) {
            // HIT
            this.state.stats.hits++;
            this.state.lastAction = `VPN ${virtualPageNumber} found in TLB. Physical Frame: ${this.state.tlb[entryIndex].ppn} (Fast)`;

            // LRU-ish: Move to front? Simple FIFO is fine for sim, or swap to end.
            const entry = this.state.tlb.splice(entryIndex, 1)[0];
            this.state.tlb.push(entry);

        } else {
            // MISS
            this.state.stats.misses++;
            const ppn = this.pageTable[virtualPageNumber] || 0; // Default 0 if unmapped
            this.state.lastAction = `VPN ${virtualPageNumber} MISS! Walking Page Table... Loaded Frame ${ppn}. (Slow)`;

            // Add to TLB
            if (this.state.tlb.length >= this.TLB_SIZE) {
                this.state.tlb.shift(); // Evict oldest
            }
            this.state.tlb.push({ vpn: virtualPageNumber, ppn: ppn });
        }

        this.notify();
    }

    subscribe(callback) {
        this.subscribers.push(callback);
    }

    notify() {
        this.subscribers.forEach(cb => cb(this));
    }
}
