/* 
 * ENGINE.JS - The Physics of Computation
 * The core loop that drives all simulations.
 * It does not know about transistors or arrays. It only knows State and History.
 */

export class SimulationEngine {
    constructor(model, renderer, config = {}) {
        this.model = model;
        this.renderer = renderer;
        this.config = config;

        this.history = [];
        this.tickCount = 0;
        this.isRunning = false;

        // Initial binding
        this.renderer.bindInput((action) => this.handleInput(action));
    }

    step() {
        // 1. Snapshot State (Copy)
        const rawState = this.model.state;
        if (!rawState) {
            console.warn("Engine: Model missing .state!", this.model);
            // Fallback: Try to use the model itself if state is missing (Legacy support)
            // If legacy models put props on 'this', we can try to snapshot 'this' sans methods.
            // But simpler to just skip snapshot/render if broken.
            // Actually, let's try to proceed if we can, or just return to avoid crash.
            return;
        }

        let stateSnapshot;
        try {
            stateSnapshot = JSON.parse(JSON.stringify(rawState));
        } catch (e) {
            console.error("Engine: State snapshot failed", e);
            stateSnapshot = {};
        }

        this.history.push(stateSnapshot);

        // 2. Render
        if (this.renderer && this.renderer.render) {
            this.renderer.render(rawState, this.getMetrics());
        }
    }

    handleInput(action) {
        console.log("Engine Input:", action);

        // Delegate logic to model
        if (action.type === 'READ') {
            if (this.model.read) this.model.read(action.stride);
            this.step();
            return;
        }
        if (action.type === 'SELECT_LEVEL') {
            if (this.model.selectLevel) this.model.selectLevel(action.level);
            this.step();
            return;
        }

        // Prefetch Controls
        if (action.type === 'RESET') {
            if (this.model.reset) this.model.reset();
            this.step();
            return;
        }
        if (action.type === 'PATTERN_SEQ') {
            // Auto-play sequence
            this.model.reset();
            let i = 0;
            const iv = setInterval(() => {
                if (i >= 20) clearInterval(iv);
                else {
                    this.model.access(i);
                    this.step(); // Render step
                    i++;
                }
            }, 300);
            return;
        }
        if (action.type === 'PATTERN_RAND') {
            this.model.reset();
            let count = 0;
            const iv = setInterval(() => {
                if (count >= 10) clearInterval(iv);
                else {
                    // Random jump
                    let idx = Math.floor(Math.random() * 20);
                    this.model.access(idx);
                    this.step(); // Render step
                    count++;
                }
            }, 500);
            return;
        }

        // TLB Controls
        if (action.type === 'ACCESS_SEQ') {
            if (!this.seqCounter) this.seqCounter = 0;
            if (this.model.access) this.model.access(this.seqCounter++);
            if (this.seqCounter > 20) this.seqCounter = 0;
            this.step();
            return;
        }
        if (action.type === 'ACCESS_RAND') {
            if (this.model.access) this.model.access(Math.floor(Math.random() * 20));
            this.step();
            return;
        }

        // MESI Controls
        if (action.type === 'MESI_READ') {
            if (this.model.read) this.model.read(action.core);
            this.step();
            return;
        }
        if (action.type === 'MESI_WRITE') {
            if (this.model.write) this.model.write(action.core);
            this.step();
            return;
        }

        const changed = this.model.update(action);

        // Only step time if state changed or if it's a "clock" event
        if (changed) {
            this.tickCount++;
            this.step();
        }
    }

    getMetrics() {
        return {
            ticks: this.tickCount,
            energy: this.model.energy || 0
        };
    }
}
