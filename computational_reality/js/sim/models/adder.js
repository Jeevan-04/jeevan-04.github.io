
export class RippleAdderModel {
    constructor() {
        this.inputA = 0; // Integer 0-15
        this.inputB = 0; // Integer 0-15

        // Internal state
        this.sum = 0; // Integer 0-15 (Result)
        this.carryOut = 0; // The 5th bit (Overflow)

        // Individual bit states for visualization [LSB...MSB]
        this.bitsA = [0, 0, 0, 0];
        this.bitsB = [0, 0, 0, 0];
        this.bitsSum = [0, 0, 0, 0];
        this.carries = [0, 0, 0, 0]; // Carries between stages

        this.metrics = {
            overflow: false,
            delay: 0
        };
    }

    reset() {
        this.inputA = 0;
        this.inputB = 0;
        this.updateLogic();
    }

    update(action) {
        if (!action) return false;

        let changed = false;

        switch (action.type) {
            case 'TOGGLE_A_BIT':
                // action.bit is index 0-3
                this.bitsA[action.bit] = this.bitsA[action.bit] ? 0 : 1;
                this.inputA = this.bitsToInt(this.bitsA);
                changed = true;
                break;
            case 'TOGGLE_B_BIT':
                this.bitsB[action.bit] = this.bitsB[action.bit] ? 0 : 1;
                this.inputB = this.bitsToInt(this.bitsB);
                changed = true;
                break;
            case 'SET_A':
                this.inputA = action.value & 15; // Clamp to 4 bits
                this.bitsA = this.intToBits(this.inputA);
                changed = true;
                break;
            case 'SET_B':
                this.inputB = action.value & 15;
                this.bitsB = this.intToBits(this.inputB);
                changed = true;
                break;
        }

        if (changed) {
            this.updateLogic();
            return true;
        }
        return false;
    }

    updateLogic() {
        // Simulate Ripple Carry Adder behavior
        let carry = 0;
        this.carries = []; // Reset visual carries

        for (let i = 0; i < 4; i++) {
            const a = this.bitsA[i];
            const b = this.bitsB[i];

            // Full Adder Logic
            // Sum = A ^ B ^ Cin
            const sum = a ^ b ^ carry;

            // Cout = (A & B) | (Cin & (A ^ B))
            const nextCarry = (a & b) | (carry & (a ^ b));

            this.bitsSum[i] = sum;
            this.carries[i] = nextCarry; // Store carry out of this stage

            carry = nextCarry;
        }

        this.carryOut = carry;
        this.sum = this.bitsToInt(this.bitsSum);

        // Metrics & State
        this.metrics.overflow = (this.carryOut === 1);

        // Simplified Delay Model: 
        // Base delay per bit + extra if carry propagates
        // For pedagogy, we can just say delay = depth of carry chain
        // But for simple metric, let's just say 20ps per bit
        this.metrics.delay = 4 * 20;
    }

    // Helper: [LSB, ..., MSB] -> Int
    bitsToInt(bits) {
        let val = 0;
        for (let i = 0; i < 4; i++) {
            val += bits[i] << i;
        }
        return val;
    }

    // Helper: Int -> [LSB, ..., MSB]
    intToBits(val) {
        const bits = [0, 0, 0, 0];
        for (let i = 0; i < 4; i++) {
            bits[i] = (val >> i) & 1;
        }
        return bits;
    }

    get state() {
        return {
            inputA: this.inputA,
            inputB: this.inputB,
            bitsA: this.bitsA,
            bitsB: this.bitsB,
            bitsSum: this.bitsSum,
            carries: this.carries,
            sum: this.sum,
            carryOut: this.carryOut,
            metrics: this.metrics
        };
    }
}
