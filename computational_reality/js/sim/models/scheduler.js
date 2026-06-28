
export class SchedulerModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.threads = [
            { id: 'A', color: '#F44336', progress: 0, state: 'WAITING' },
            { id: 'B', color: '#2196F3', progress: 0, state: 'WAITING' },
            { id: 'C', color: '#4CAF50', progress: 0, state: 'WAITING' },
            { id: 'D', color: '#FFC107', progress: 0, state: 'WAITING' }
        ];
        this.activeIdx = 0; // Starts with A
        this.quantum = 20; // Cycles per slice
        this.maxQuantum = 20;
        this.switchCost = 5;
        this.switchTimer = 0;
        this.isSwitching = false;
        this.cycle = 0;
        this.threads[0].state = 'RUNNING';
        this.msg = "Thread A is running.";
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }

        // Auto-tick (animation driven usually, but we step per update here if driven by loop)
        // For this framework, we assume update is called on tick or button. 
        // Let's make it step-based via a 'STEP' action or just auto-run if we had an engine.
        // We'll assume the renderer drives it via "STEP" commands or the engine does.
        // But our engine calls update() periodically if running? 
        // Actually, previous sims were manual or loop-based. 
        // Let's support a "TICK" action.

        if (action.type === 'TICK') {
            this.tick();
            return true;
        }
        return false;
    }

    tick() {
        this.cycle++;

        if (this.isSwitching) {
            this.switchTimer--;
            this.msg = "Context Switching... (Overhead)";
            if (this.switchTimer <= 0) {
                this.isSwitching = false;
                this.activeIdx = (this.activeIdx + 1) % this.threads.length;
                this.threads[this.activeIdx].state = 'RUNNING';
                this.quantum = this.maxQuantum;
                this.msg = `Thread ${this.threads[this.activeIdx].id} is now RUNNING.`;
            }
            return;
        }

        // Run current thread
        const t = this.threads[this.activeIdx];
        t.progress += 0.5; // Progress speed
        if (t.progress > 100) t.progress = 0; // Loop

        this.quantum--;

        if (this.quantum <= 0) {
            // Time's up!
            t.state = 'WAITING';
            this.isSwitching = true;
            this.switchTimer = this.switchCost;
            this.msg = `Thread ${t.id} Quantum Expired. Preempting...`;
        }
    }

    get state() {
        return {
            threads: this.threads,
            activeIdx: this.activeIdx,
            isSwitching: this.isSwitching,
            msg: this.msg
        };
    }
}
