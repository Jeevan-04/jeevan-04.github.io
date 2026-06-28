
export class IntensityModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.ai = 1; // Arithmetic Intensity: FLOPs / Byte
        this.cycles = 0;
        this.stats = {
            memUtil: 0, // %
            aluUtil: 0, // %
            bottleneck: 'MEMORY' // MEMORY | COMPUTE
        };
        this.msg = "Set Intensity to start.";
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }
        if (action && action.type === 'SET_AI') {
            this.ai = action.value;
            this.calc();
            return true;
        }
        return false;
    }

    calc() {
        // Simplified Roofline Logic
        // Assume Machine Balance: Can do 4 FLOPs per 1 Byte of Bandwidth.
        // Balance Point = 4.

        const machineBalance = 4;

        // If AI < Balance: Memory Bound.
        // We saturate Memory (100%).
        // ALUs work at (AI / Balance) * 100%.

        // If AI > Balance: Compute Bound.
        // ALUs saturate (100%).
        // Memory works at (Balance / AI) * 100%.

        if (this.ai < machineBalance) {
            this.stats.bottleneck = 'MEMORY';
            this.stats.memUtil = 100;
            this.stats.aluUtil = Math.round((this.ai / machineBalance) * 100);
            this.msg = `Low Intensity (${this.ai}). Waiting for DRAM. ALUs Starved.`;
        } else {
            this.stats.bottleneck = 'COMPUTE';
            this.stats.aluUtil = 100;
            this.stats.memUtil = Math.round((machineBalance / this.ai) * 100);
            this.msg = `High Intensity (${this.ai}). ALUs Saturated. Memory Efficient.`;
        }
    }

    get state() {
        return {
            ai: this.ai,
            stats: this.stats,
            msg: this.msg
        };
    }
}
