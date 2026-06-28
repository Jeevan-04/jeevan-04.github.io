/*
 * Transistor Model (Ch01)
 * Simulates a single MOSFET as a valve.
 */

export class TransistorModel {
    constructor() {
        this.state = {
            gateVoltage: 0, // 0 or 5
            sourceVoltage: 5, // Always 5V for this simplified high-side demo
            drainCurrent: 0,
            isOn: false
        };
        this.energy = 0;
    }

    update(action) {
        if (action.type === 'APPLY_VOLTAGE') {
            this.state.gateVoltage = action.value;
            this.state.isOn = (this.state.gateVoltage >= 1); // Threshold mechanics

            // Physics: If ON, current flows.
            if (this.state.isOn) {
                this.state.drainCurrent = 1;
                this.energy += 1; // Leakage/switching cost
            } else {
                this.state.drainCurrent = 0;
            }
            return true;
        }
        return false;
    }
}
