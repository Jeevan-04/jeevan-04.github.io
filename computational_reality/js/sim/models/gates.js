
export class LogicGateModel {
    constructor() {
        this.inputA = 0;
        this.inputB = 0;

        // Internal state (derived)
        this.sum = 0;
        this.carry = 0;

        // Metrics
        this.transistorCount = 22; // XOR (16) + AND (6)
        this.gateDelay = 3; // Critical path is XOR (3 NAND delays)
    }

    reset() {
        this.inputA = 0;
        this.inputB = 0;
        this.updateLogic();
    }

    update(action) {
        if (!action) return;

        switch (action.type) {
            case 'TOGGLE_A':
                this.inputA = this.inputA ? 0 : 1;
                this.updateLogic();
                return true;
            case 'TOGGLE_B':
                this.inputB = this.inputB ? 0 : 1;
                this.updateLogic();
                return true;
            case 'SET_INPUT':
                // Useful for potential future automation
                if (action.target === 'A') this.inputA = action.value;
                if (action.target === 'B') this.inputB = action.value;
                this.updateLogic();
                return true;
        }
        return false;
    }

    updateLogic() {
        // Half Adder Logic
        // Sum = A XOR B
        // Carry = A AND B

        this.sum = (this.inputA ^ this.inputB);
        this.carry = (this.inputA && this.inputB);
    }

    step(dt) {
        // Logic is "frozen" and timeless in this abstraction, 
        // unlike the fluid dynamics of the transistor level.
        // We act as if it settles instantly for this specific interactive lab,
        // though the "Delay" metric tells the truth.
    }

    get state() {
        return {
            a: this.inputA,
            b: this.inputB,
            sum: this.sum,
            carry: this.carry,
            metrics: {
                transistors: this.transistorCount,
                delay: this.gateDelay,
                power: (this.inputA + this.inputB) * 10 // Arbitrary "active" energy unit
            }
        };
    }
}
