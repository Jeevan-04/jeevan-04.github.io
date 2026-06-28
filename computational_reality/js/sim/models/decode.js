
export class DecodeModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.inputQueue = []; // { type: 'SIMPLE' | 'COMPLEX', uops: 1 or 4 }
        this.outputQueue = []; // µops
        this.decoderWidth = 4;

        this.cycles = 0;
        this.totalInstr = 0;
        this.totalUops = 0;

        this.msg = "Decoders Ready. Feed the machine.";
        this.logs = [];
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }
        if (action && action.type === 'ADD_SIMPLE') {
            // Add batch of Simple Instructions (RISC style)
            // e.g., ADD, SUB, MOV
            for (let i = 0; i < 4; i++) this.inputQueue.push({ type: 'SIMPLE', uops: 1, color: '#4CAF50' });
            this.msg = "Added 4 Simple Instructions.";
            return true;
        }
        if (action && action.type === 'ADD_COMPLEX') {
            // Add batch of Complex Instructions (x86 style)
            // e.g., REP MOVSB, ENTER
            for (let i = 0; i < 4; i++) this.inputQueue.push({ type: 'COMPLEX', uops: 4, color: '#F44336' });
            this.msg = "Added 4 Complex Instructions.";
            return true;
        }
        if (action && action.type === 'TICK') {
            this.tick();
            return true;
        }
        return false;
    }

    tick() {
        this.cycles++;

        let decodedCount = 0;
        let bwUsed = 0;
        let consumedIndices = 0;

        // Try to decode up to 4 items from queue
        // Constraint: A Complex instruction might block the width or take specific decoders.
        // For physics simplicity:
        // - Simple: Takes 1 slot.
        // - Complex: Takes 4 slots (monopolizes the cycle - simplified for "ROM" lookup).

        // Peek at head
        if (this.inputQueue.length > 0) {
            const head = this.inputQueue[0];

            if (head.type === 'SIMPLE') {
                // Try to consume as many simple-ish as possible up to width
                while (decodedCount < this.decoderWidth && this.inputQueue.length > 0) {
                    const next = this.inputQueue[0];
                    if (next.type === 'COMPLEX') break; // Blocked by complex? Or just stop batch?
                    // actually, if we mix simple and complex, complex stops the group.

                    this.inputQueue.shift(); // Consume
                    this.outputQueue.push(next);
                    decodedCount++;
                    this.totalInstr++;
                    this.totalUops += next.uops;
                }
                this.msg = `Decoded ${decodedCount} Simple Insts.`;
            } else if (head.type === 'COMPLEX') {
                // Complex monopolizes the decoder for this cycle (Microcode ROM lookup)
                this.inputQueue.shift();
                this.outputQueue.push(head);
                decodedCount = 1;
                this.totalInstr++;
                this.totalUops += head.uops;
                this.msg = `Decoded 1 Complex Inst (Exploded to ${head.uops} µops).`;
            }
        } else {
            this.msg = "Queue Empty. Waiting for fetch...";
        }

        // Drain output queue (to Dispatch) - visualized just by clearing for now or keeping last N
        if (this.outputQueue.length > 8) {
            this.outputQueue = this.outputQueue.slice(-8);
        }
    }

    get state() {
        return {
            inputQueue: this.inputQueue,
            outputQueue: this.outputQueue,
            width: this.decoderWidth,
            stats: {
                cycles: this.cycles,
                instr: this.totalInstr,
                uops: this.totalUops,
                ipc: this.cycles > 0 ? (this.totalInstr / this.cycles).toFixed(2) : "0.00"
            },
            msg: this.msg
        };
    }
}
