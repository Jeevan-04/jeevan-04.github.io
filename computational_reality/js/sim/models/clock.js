
export class ClockModel {
    constructor() {
        this.d = 0;       // Data Input
        this.clk = 0;     // Clock Input
        this.q = 0;       // Output

        // For visualization of history (like an oscilloscope)
        this.historyD = new Array(50).fill(0);
        this.historyQ = new Array(50).fill(0);
        this.historyClk = new Array(50).fill(0);
    }

    reset() {
        this.d = 0;
        this.clk = 0;
        this.q = 0;
        this.historyD.fill(0);
        this.historyQ.fill(0);
        this.historyClk.fill(0);
    }

    update(action) {
        if (!action) return false;

        let changed = false;

        switch (action.type) {
            case 'TOGGLE_D':
                this.d = this.d ? 0 : 1;
                changed = true;
                break;
            case 'TOGGLE_CLOCK':
                const oldClk = this.clk;
                this.clk = this.clk ? 0 : 1;

                // Rising Edge Logic: Low (0) -> High (1)
                if (oldClk === 0 && this.clk === 1) {
                    this.q = this.d; // Capture!
                }
                changed = true;
                break;
        }

        if (changed) {
            // Shift history
            this.historyD.shift(); this.historyD.push(this.d);
            this.historyClk.shift(); this.historyClk.push(this.clk);
            this.historyQ.shift(); this.historyQ.push(this.q);
            return true;
        }
        return false;
    }

    get state() {
        return {
            d: this.d,
            clk: this.clk,
            q: this.q,
            history: {
                d: this.historyD,
                clk: this.historyClk,
                q: this.historyQ
            }
        };
    }
}
