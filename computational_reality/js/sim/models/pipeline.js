
export class PipelineModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.cycle = 0;
        this.retiredCount = 0;
        // The 5 Stages: IF, ID, EX, MEM, WB
        // Each stage holds an instruction (string) or null (bubble)
        this.stages = {
            IF: null,
            ID: null,
            EX: null,
            MEM: null,
            WB: null
        };
        // Instruction Queue (Program Counter source)
        this.pc = 1;
        this.history = []; // Log for visualization { cycle, IF, ID, EX, MEM, WB }

        // Mode: 'SCALAR' (One at a time) vs 'PIPELINE' (Streaming)
        this.mode = 'PIPELINE';
        this.autoRun = false;
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'MODE_SCALAR':
                this.mode = 'SCALAR';
                this.reset();
                return true;
            case 'MODE_PIPELINE':
                this.mode = 'PIPELINE';
                this.reset();
                return true;
            case 'STEP':
                this.clockTick();
                return true;
            case 'RESET':
                this.reset();
                return true;
        }
        return false;
    }

    clockTick() {
        this.cycle++;

        // 1. Move WB to Retired
        if (this.stages.WB) {
            this.retiredCount++;
        }

        // 2. Shift stages right
        this.stages.WB = this.stages.MEM;
        this.stages.MEM = this.stages.EX;
        this.stages.EX = this.stages.ID;
        this.stages.ID = this.stages.IF;

        // 3. Fetch new instruction (IF)
        // In Scalar mode, only fetch if pipeline is empty (WB is null implies previous finished? No, checking all.)
        const isPipelineEmpty = !this.stages.ID && !this.stages.EX && !this.stages.MEM && !this.stages.WB;

        if (this.mode === 'SCALAR') {
            if (isPipelineEmpty) {
                this.stages.IF = `I-${this.pc.toString().padStart(2, '0')}`;
                this.pc++;
            } else {
                this.stages.IF = null; // Bubble
            }
        } else {
            // Pipeline Mode: Always fetch
            this.stages.IF = `I-${this.pc.toString().padStart(2, '0')}`;
            this.pc++;
        }

        // Log history (keep last 10 lines)
        this.history.push({
            cycle: this.cycle,
            ...this.stages
        });
        if (this.history.length > 8) this.history.shift();
    }

    get state() {
        return {
            cycle: this.cycle,
            stages: this.stages,
            mode: this.mode,
            retired: this.retiredCount,
            history: this.history
        };
    }
}
