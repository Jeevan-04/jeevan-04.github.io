
export class HistoryModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.ghrBits = 4; // Tiny 4-bit history
        this.ghr = 0; // 0000
        this.phtSize = Math.pow(2, this.ghrBits); // 16 entries
        this.pht = new Array(this.phtSize).fill(1); // Default to Weakly Not Taken (1)

        // Stats
        this.total = 0;
        this.correct = 0;
        this.prediction = "NOT TAKEN"; // Based on initial state

        this.msg = "History is empty. Make a choice.";
        this.lastAction = null; // { actual, predicted, result }
        this.updatePrediction();
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }
        if (action && action.type === 'BRANCH_TAKEN') {
            this.handleBranch(true);
            return true;
        }
        if (action && action.type === 'BRANCH_NOT_TAKEN') {
            this.handleBranch(false);
            return true;
        }
        return false;
    }

    handleBranch(actualTaken) {
        // 1. Check Prediction (Before update)
        const counter = this.pht[this.ghr];
        const predictedTaken = counter >= 2; // 2 or 3 means Taken
        const isCorrect = (actualTaken === predictedTaken);

        this.total++;
        if (isCorrect) this.correct++;

        const result = isCorrect ? "CORRECT" : "MISPREDICT";
        this.msg = `Branch was ${actualTaken ? 'TAKEN' : 'NOT TAKEN'}. Prediction was ${result}.`;

        this.lastAction = {
            ghr: this.ghr,
            counterBefore: counter,
            actual: actualTaken,
            result
        };

        // 2. Train (Update PHT)
        // Saturating counter logic
        if (actualTaken) {
            if (this.pht[this.ghr] < 3) this.pht[this.ghr]++;
        } else {
            if (this.pht[this.ghr] > 0) this.pht[this.ghr]--;
        }

        // 3. Update History (Shift in new bit)
        // GHR = (GHR << 1 | bit) & mask
        const bit = actualTaken ? 1 : 0;
        this.ghr = ((this.ghr << 1) | bit) & (this.phtSize - 1);

        this.updatePrediction();
    }

    updatePrediction() {
        const counter = this.pht[this.ghr];
        this.prediction = counter >= 2 ? "TAKEN" : "NOT TAKEN";
    }

    get state() {
        return {
            ghr: this.ghr,
            ghrBits: this.ghrBits,
            pht: this.pht,
            prediction: this.prediction,
            accuracy: this.total > 0 ? Math.round((this.correct / this.total) * 100) + "%" : "-",
            msg: this.msg,
            lastAction: this.lastAction
        };
    }
}
