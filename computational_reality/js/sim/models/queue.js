
export class QueueModel {
    constructor() {
        this.size = 16; // 16 slots total
        this.buffer = new Array(this.size).fill(null);
        this.head = 0; // Write Index (Producer)
        this.tail = 0; // Read Index (Consumer)
        this.count = 0;

        // Simulation Constants
        this.CACHE_LINE_SIZE = 8; // Slots per cache line for visual demonstration
    }

    reset() {
        this.buffer.fill(null);
        this.head = 0;
        this.tail = 0;
        this.count = 0;
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'ENQUEUE':
                if (this.count < this.size) {
                    this.buffer[this.head] = action.value;
                    this.head = (this.head + 1) % this.size;
                    this.count++;
                    return true;
                }
                break;
            case 'DEQUEUE':
                if (this.count > 0) {
                    this.buffer[this.tail] = null; // Visual cleanup
                    this.tail = (this.tail + 1) % this.size;
                    this.count--;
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
        // Calculate False Sharing Risk
        // If Head and Tail are in the same "Cache Line" block
        const headLine = Math.floor(this.head / this.CACHE_LINE_SIZE);
        const tailLine = Math.floor(this.tail / this.CACHE_LINE_SIZE);
        const falseSharing = (headLine === tailLine);

        return {
            buffer: this.buffer,
            head: this.head,
            tail: this.tail,
            count: this.count,
            size: this.size,
            falseSharing: falseSharing
        };
    }
}
