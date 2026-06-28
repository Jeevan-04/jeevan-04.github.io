
export class BtbModel {
    constructor() {
        this.reset('MONO');
    }

    reset(mode = 'MONO') {
        this.mode = mode;
        this.cycle = 0;
        this.totalCalls = 0;
        this.mispredictions = 0;

        // Simulating a BTB (Branch Target Buffer)
        // It remembers the LAST target for this instruction address.
        this.btbTarget = null;

        // Targets: separate "addresses" or handlers
        this.targets = ['Square.draw', 'Circle.draw', 'Triangle.draw', 'Hexagon.draw'];

        // Call Sequence Generator
        this.sequenceIndex = 0;
        this.history = [];
        this.msg = "Ready.";
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP':
                this.step();
                return true;
            case 'RESET_MONO':
                this.reset('MONO');
                this.msg = "Mode: Monomorphic (Stable Type)";
                return true;
            case 'RESET_POLY':
                this.reset('POLY');
                this.msg = "Mode: Polymorphic (Alternating Types)";
                return true;
            case 'RESET_MEGA':
                this.reset('MEGA');
                this.msg = "Mode: Megamorphic (Random Types)";
                return true;
        }
        return false;
    }

    step() {
        this.cycle++;
        this.totalCalls++;

        // 1. Determine Actual Target
        let actualTarget;
        if (this.mode === 'MONO') {
            actualTarget = this.targets[0]; // Always Square
        } else if (this.mode === 'POLY') {
            // Alternate Square / Circle
            actualTarget = (this.sequenceIndex % 2 === 0) ? this.targets[0] : this.targets[1];
        } else {
            // MEGA: Random among 4
            const r = Math.floor(Math.random() * 4);
            actualTarget = this.targets[r];
        }
        this.sequenceIndex++;

        // 2. Predict using BTB
        // If we have seen this before, we predict the last target.
        // If null, we predict Default (or Stall). Let's say we predict "Assume Last".
        const prediction = this.btbTarget || "Unknown";

        // 3. Compare
        const correct = (prediction === actualTarget);

        if (correct) {
            this.msg = `Hit! Predicted ${prediction}`;
        } else {
            this.mispredictions++;
            this.msg = `Miss! Saw ${actualTarget}, expected ${prediction}`;
            // Penalty: Flush pipeline + Retarget
            this.cycle += 10;
        }

        // 4. Update BTB
        // The CPU learns the new target
        this.btbTarget = actualTarget;

        // History
        this.history.push({ target: actualTarget, correct });
        if (this.history.length > 20) this.history.shift();
    }

    get state() {
        return {
            mode: this.mode,
            cycle: this.cycle,
            calls: this.totalCalls,
            misses: this.mispredictions,
            accuracy: this.totalCalls === 0 ? 0 : Math.round(((this.totalCalls - this.mispredictions) / this.totalCalls) * 100),
            btb: this.btbTarget,
            history: this.history,
            msg: this.msg
        };
    }
}
