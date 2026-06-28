
export class MispredictionModel {
    constructor() {
        this.reset('SORTED');
    }

    reset(mode = 'SORTED') {
        this.mode = mode;
        this.cycle = 0;
        this.pc = 0; // Program Counter (Index in array)
        this.totalBranches = 0;
        this.mispredictions = 0;
        this.counter = 2; // Weakly Taken
        this.flushPenalty = 0;
        this.history = []; // Keep last 10 results

        // Generate Data
        // Value > 50 is "TAKEN", <= 50 is "NOT TAKEN"
        this.data = [];
        if (mode === 'SORTED') {
            // 0..100 Sorted
            for (let i = 0; i < 100; i++) this.data.push(i);
        } else {
            // 0..100 Random
            for (let i = 0; i < 100; i++) this.data.push(Math.floor(Math.random() * 100));
        }

        this.finished = false;
        this.msg = "Ready.";
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP':
                if (!this.finished) this.step();
                return true;
            case 'RESET_SORTED':
                this.reset('SORTED');
                return true;
            case 'RESET_RANDOM':
                this.reset('RANDOM');
                return true;
            case 'RUN_ALL':
                while (!this.finished) this.step();
                return true;
        }
        return false;
    }

    step() {
        if (this.finished) return;

        // Flushing penalty
        if (this.flushPenalty > 0) {
            this.flushPenalty--;
            this.cycle++;
            this.msg = `Flushing Pipeline... (${this.flushPenalty} left)`;
            return;
        }

        // Processing one item
        // Cost: 1 cycle for execute + potential penalty
        this.cycle++;
        this.totalBranches++;

        const val = this.data[this.pc];
        const actual = val >= 50 ? 'TAKEN' : 'NOT TAKEN';

        // Predict
        const prediction = (this.counter >= 2) ? 'TAKEN' : 'NOT TAKEN';

        // Update History
        this.history.push({ val, prediction, actual, correct: prediction === actual });
        if (this.history.length > 20) this.history.shift();

        if (prediction === actual) {
            // Correct logic
            if (actual === 'TAKEN') {
                if (this.counter < 3) this.counter++;
            } else {
                if (this.counter > 0) this.counter--;
            }
            this.msg = `Correct! Pred: ${prediction}`;
        } else {
            // Incorrect
            this.mispredictions++;
            this.flushPenalty = 15; // Expensive flush!

            // Adjust counter
            if (actual === 'TAKEN') {
                if (this.counter < 3) this.counter++;
            } else {
                if (this.counter > 0) this.counter--;
            }
            this.msg = `MISPREDICTION! Pipeline Flushed.`;
        }

        this.pc++;
        if (this.pc >= this.data.length) {
            this.finished = true;
            this.msg = `Done. Total Cycles: ${this.cycle}`;
        }
    }

    get state() {
        return {
            mode: this.mode,
            cycle: this.cycle,
            branches: this.totalBranches,
            misses: this.mispredictions,
            accuracy: this.totalBranches === 0 ? 0 : Math.round(((this.totalBranches - this.mispredictions) / this.totalBranches) * 100),
            dataSample: this.data.slice(Math.max(0, this.pc - 2), this.pc + 3), // Show window
            pc: this.pc,
            finished: this.finished,
            msg: this.msg,
            history: this.history
        };
    }
}
