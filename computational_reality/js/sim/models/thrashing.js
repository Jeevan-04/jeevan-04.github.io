
export class ThrashingModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.ramSize = 3;
        this.ram = new Array(this.ramSize).fill(null); // { vPage, dirty }
        this.disk = {}; // vPage -> exists

        this.status = 'IDLE';
        this.timer = 0;
        this.targetTask = null; // { type, vPage, victimIdx }

        this.msg = "RAM is empty. Disk is Silent.";
        this.cycles = 0;
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }

        // Handle IO Wait
        if (this.status !== 'IDLE') {
            this.timer--;
            this.cycles++;
            if (this.timer <= 0) {
                this.completeIO();
            }
            return true; // Busy
        }

        if (action && action.type === 'YIELD') {
            // Just tick
            return true;
        }

        if (action && action.type === 'ACCESS') {
            this.handleAccess(action.vPage);
            return true;
        }

        return false;
    }

    handleAccess(vPage) {
        // 1. Check RAM
        const idx = this.ram.findIndex(slot => slot && slot.vPage === vPage);
        if (idx !== -1) {
            this.msg = `Page ${vPage} found in RAM. Fast access.`;
            return;
        }

        // 2. Page Fault (Major)
        this.msg = `Page ${vPage} MISS. Initiating Swap...`;

        // Find victim
        let victimIdx = -1;
        // Priority: Empty slot
        victimIdx = this.ram.findIndex(s => s === null);

        if (victimIdx === -1) {
            // RAM Full. Must Evict (LRU-ish, just pick random/0 for sim)
            victimIdx = 0;
            const victim = this.ram[victimIdx];

            // Start Write (Swap Out)
            this.status = 'WRITING';
            this.timer = 20; // Simulated latency
            this.targetTask = { type: 'SWAP_IN', vPage, victimIdx }; // Chain: Write then Read
            this.msg = `Swapping OUT Page ${victim.vPage} to Disk... (Latency)`;
        } else {
            // Empty slot, just Read (Swap In)
            this.status = 'READING';
            this.timer = 20;
            this.targetTask = { type: 'READ_ONLY', vPage, victimIdx };
            this.msg = `Reading Page ${vPage} from Disk... (Latency)`;
        }
    }

    completeIO() {
        if (this.status === 'WRITING') {
            // Write done. Now Read target.
            const { vPage, victimIdx } = this.targetTask;
            // "Write" to disk logic (virtual)
            this.disk[this.ram[victimIdx].vPage] = true;

            this.status = 'READING';
            this.timer = 20; // Read latency
            this.msg = `Swap Out complete. Now Reading Page ${vPage}...`;
        } else if (this.status === 'READING') {
            // Read done. Update RAM.
            const { vPage, victimIdx } = this.targetTask;
            this.ram[victimIdx] = { vPage, dirty: false };

            this.status = 'IDLE';
            this.msg = `Page ${vPage} loaded into RAM. CPU Resumed.`;
        }
    }

    get state() {
        return {
            ram: this.ram,
            status: this.status,
            timer: this.timer,
            msg: this.msg
        };
    }
}
