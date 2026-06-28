
export class PathologicalModel {
    constructor() {
        this.reset();
    }

    reset() {
        // Same hardware as Ch36
        this.ghrBits = 5;
        this.phtSize = 32;
        this.pht = new Array(this.phtSize).fill(1); // Weakly NT
        this.ghr = 0;

        this.total = 0;
        this.correct = 0;

        this.mode = 'IDLE'; // CONSTANT | PATTERN | RANDOM
        this.msg = "Select a Data Pattern.";
        this.history = []; // Visualization of last few results
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }
        if (action && action.type === 'RUN_CONSTANT') {
            this.mode = 'CONSTANT';
            this.runBatch(1); // Run 1 step per click or batch? Let's do batch for speed impact
            return true;
        }
        if (action && action.type === 'RUN_PATTERN') {
            this.mode = 'PATTERN';
            this.runBatch(1);
            return true;
        }
        if (action && action.type === 'RUN_RANDOM') {
            this.mode = 'RANDOM';
            this.runBatch(1);
            return true;
        }
        // Auto-run tick?
        if (action && action.type === 'TICK') {
            this.runBatch(1);
            return true;
        }
        return false;
    }

    runBatch(n) {
        for (let i = 0; i < n; i++) {
            this.step();
        }
    }

    step() {
        // 1. Generate Truth based on Mode
        let actual = false;
        if (this.mode === 'CONSTANT') {
            actual = true; // Always Taken
        } else if (this.mode === 'PATTERN') {
            // T, N, T, N...
            actual = (this.total % 2 === 0);
        } else if (this.mode === 'RANDOM') {
            actual = Math.random() > 0.5;
        }

        // 2. Predict
        const counter = this.pht[this.ghr];
        const prediction = counter >= 2;
        const isCorrect = (prediction === actual);

        // 3. Update Stats
        this.total++;
        if (isCorrect) this.correct++;

        // 4. Update Hardware
        // Saturating Counter
        if (actual) {
            if (this.pht[this.ghr] < 3) this.pht[this.ghr]++;
        } else {
            if (this.pht[this.ghr] > 0) this.pht[this.ghr]--;
        }
        // GHR Shift
        const bit = actual ? 1 : 0;
        this.ghr = ((this.ghr << 1) | bit) & (this.phtSize - 1);

        // 5. Log
        this.msg = `Mode: ${this.mode}. Accuracy: ${this.accuracy}`;
        this.history.unshift({ actual, prediction, isCorrect });
        if (this.history.length > 20) this.history.pop();
    }

    get accuracy() {
        return this.total > 0 ? Math.round((this.correct / this.total) * 100) + "%" : "-";
    }

    get state() {
        return {
            mode: this.mode,
            pht: this.pht,
            ghr: this.ghr,
            accuracy: this.accuracy,
            total: this.total,
            msg: this.msg,
            history: this.history
        };
    }
}
