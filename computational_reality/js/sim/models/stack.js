
export class StackModel {
    constructor() {
        // Mock Memory: Addresses 0x1000 down to 0x0000
        // Let's simulated a small stack of 16 slots (32-bit words)
        this.size = 16;
        this.memory = new Array(this.size).fill(0);

        // Stack grows "down" (High index to Low index in our array abstraction, 
        // to match the visual "Address High at Top").
        // Let's say Index 15 is Top Address (0x103C), Index 0 is Bottom (0x1000).
        // Initial SP points "outside" the stack (Index 16 equivalent, or just above top).
        this.sp = this.size;
    }

    reset() {
        this.memory.fill(0);
        this.sp = this.size;
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'PUSH':
                if (this.sp > 0) {
                    this.sp--;
                    this.memory[this.sp] = action.value;
                    return true;
                }
                break;
            case 'POP':
                if (this.sp < this.size) {
                    // We don't clear the memory! Ghost remains.
                    this.sp++;
                    return true;
                }
                break;
            case 'RESET':
                this.reset();
                return true;
        }
        return false;
    }

    get state() {
        return {
            memory: this.memory,
            sp: this.sp,
            size: this.size
        };
    }
}
