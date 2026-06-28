
export class BitModel {
    constructor() {
        this.value = 0; // 32-bit integer storage
        // Defaults to a recognizable pattern: 0x41424344 ('ABCD')
        this.value = 0x41424344;
    }

    reset() {
        this.value = 0x41424344;
    }

    update(action) {
        if (!action) return false;

        let changed = false;

        switch (action.type) {
            case 'TOGGLE_BIT':
                // action.bit is 0-31
                // XOR with mask
                this.value ^= (1 << action.bit);
                changed = true;
                break;
            case 'SET_VALUE':
                this.value = action.value | 0; // Force 32-bit integer
                changed = true;
                break;
        }

        return changed; // Direct update, no complex logic loop needed
    }

    get state() {
        return {
            raw: this.value
        };
    }
}
