
export class PredictionModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.cycle = 0;
        this.totalBranches = 0;
        this.mispredictions = 0;

        // Pattern: Loop of 5 (4 Taken, 1 Not Taken)
        // Indices: 0, 1, 2, 3 -> Taken. 4 -> Not Taken.
        this.patternIndex = 0;

        // 2-Bit Saturating Counter
        // 0: Strongly NT, 1: Weakly NT, 2: Weakly T, 3: Strongly T
        this.counter = 2; // Start Weakly Taken (Optimistic)

        this.lastResult = null; // { prediction: 'T', actual: 'T', outcome: 'CORRECT' }
        this.flushPenalty = 0; // Cycles lost
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP':
                this.step();
                return true;
            case 'RESET':
                this.reset();
                return true;
        }
        return false;
    }

    step() {
        // If we are flushing, just burn a cycle
        if (this.flushPenalty > 0) {
            this.flushPenalty--;
            this.cycle++;
            this.lastResult = { status: 'FLUSHING', cyclesLeft: this.flushPenalty };
            return;
        }

        this.cycle++;
        this.totalBranches++;

        // 1. Predict
        const prediction = (this.counter >= 2) ? 'TAKEN' : 'NOT TAKEN';

        // 2. Actual (Simulate Loop)
        // 0, 1, 2, 3 => Taken
        // 4 => Not Taken
        const actual = (this.patternIndex < 4) ? 'TAKEN' : 'NOT TAKEN';

        // Advance pattern
        this.patternIndex = (this.patternIndex + 1) % 5;

        // 3. Compare & Update
        const correct = (prediction === actual);

        if (correct) {
            // Reinforce
            if (actual === 'TAKEN') {
                if (this.counter < 3) this.counter++;
            } else {
                if (this.counter > 0) this.counter--;
            }
            this.lastResult = { prediction, actual, outcome: 'CORRECT' };
        } else {
            // Misprediction!
            this.mispredictions++;
            // Penalty: Flush pipeline (e.g., 5 cycles)
            this.flushPenalty = 5;

            // Adjust Counter
            if (actual === 'TAKEN') {
                if (this.counter < 3) this.counter++;
            } else {
                if (this.counter > 0) this.counter--;
            }
            this.lastResult = { prediction, actual, outcome: 'WRONG' };
        }
    }

    get state() {
        return {
            cycle: this.cycle,
            branches: this.totalBranches,
            misses: this.mispredictions,
            accuracy: this.totalBranches === 0 ? 0 : Math.round(((this.totalBranches - this.mispredictions) / this.totalBranches) * 100),
            counter: this.counter,
            lastResult: this.lastResult,
            patternIndex: this.patternIndex
        };
    }
}
