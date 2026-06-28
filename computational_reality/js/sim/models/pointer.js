
export class PointerModel {
    constructor() {
        this.cycles = 0;
        this.status = "IDLE"; // IDLE, FETCHING_PTR, FETCHING_VAL, DONE
        this.targetValue = 42;
        this.currentOperation = null; // 'DIRECT', 'INDIRECT'
        this.progress = 0; // 0 to 100
    }

    reset() {
        this.cycles = 0;
        this.status = "IDLE";
        this.progress = 0;
        this.currentOperation = null;
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'FETCH_DIRECT':
                this.reset();
                this.currentOperation = 'DIRECT';
                this.status = 'DONE';
                this.cycles = 1; // Instant
                return true;

            case 'FETCH_INDIRECT':
                this.reset();
                this.currentOperation = 'INDIRECT';
                this.status = 'FETCHING_PTR';
                this.cycles = 0;
                this.progress = 0;
                // We will animate this in step() actually? 
                // The engine calls step() regularly? 
                // Wait, SimulationEngine calls step() only on input/update return true.
                // It doesn't have an auto-tick unless we build it.
                // For this sim, let's treat update as a "Step" of time if we want animation?
                // Or we can just use simple state transition logic for manual clicking "Tick".
                // Let's assume the user clicks "Fetch" and we show the result.
                // Better: simple animation loop is handled by renderer or we simulation immediate result?
                // The task description said "Visual delay".
                // Let's handle 'TICK' actions or similar.
                // Or simplified: Just set state, visualizer animates.
                return true;
        }
        return false;
    }

    // Engine calls this? No, Engine calls update. 
    // If we want animation, we need a mechanism. 
    // Current Engine stops if update returns false.
    // Let's stick to discrete states.
    // User must click "Step" or we simulate the cost purely numerically?

    // Let's add a `tick()` method that Engine calls? 
    // The current Engine `engine.js` line 34: `if (changed) { tickCount++; step(); }`
    // It doesn't loop.

    // We'll simulate the "cost" by jumping state logic. 
    // Real-time animation is simpler in Renderer for purely visual effects, 
    // or we update state:

    startIndirect() {
        this.reset();
        this.currentOperation = 'INDIRECT';
        this.status = 'FETCHING_PTR';
    }

    // We will rely on Renderer to animate smoothly based on state?
    // Or simpler: We just track "Cost" metric.

    get state() {
        return {
            status: this.status,
            cycles: this.cycles,
            op: this.currentOperation
        };
    }
}
