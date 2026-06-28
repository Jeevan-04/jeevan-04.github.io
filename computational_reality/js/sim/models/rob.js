
export class RobModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.cycle = 0;
        this.pc = 1;
        // Instruction Queue
        // simple instructions with latency
        this.program = [
            { id: 1, op: 'LOAD A', latency: 6, state: 'WAIT', doneAt: -1 }, // Slow load
            { id: 2, op: 'ADD B', latency: 1, state: 'WAIT', doneAt: -1 }, // Fast independent
            { id: 3, op: 'SUB C', latency: 1, state: 'WAIT', doneAt: -1 }, // Fast independent
            { id: 4, op: 'MUL D', latency: 4, state: 'WAIT', doneAt: -1 }, // Medium
            { id: 5, op: 'STR E', latency: 1, state: 'WAIT', doneAt: -1 }, // Fast
        ];

        // Reorder Buffer (FIFO)
        // Capacity 4
        this.rob = [];
        this.robSize = 4;

        this.retiredInstructions = [];
        this.msg = "Ready to start.";
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP':
                this.clockTick();
                return true;
            case 'RESET':
                this.reset();
                return true;
        }
        return false;
    }

    clockTick() {
        this.cycle++;
        this.msg = "";

        // 1. COMMIT (Retire from Head of ROB if done)
        if (this.rob.length > 0) {
            const head = this.rob[0];
            if (head.state === 'DONE') {
                // Commit!
                const retired = this.rob.shift();
                retired.state = 'COMMITTED';
                this.retiredInstructions.push(retired);
                this.msg += `Committed Instr #${retired.id}. `;
            } else {
                this.msg += `Head #${head.id} not done (waiting). `;
            }
        }

        // 2. EXECUTE (Advance all active instructions)
        this.rob.forEach(instr => {
            if (instr.state === 'EXECUTING') {
                instr.remaining--;
                if (instr.remaining <= 0) {
                    instr.state = 'DONE';
                    instr.doneAt = this.cycle;
                }
            }
        });

        // 3. ISSUE (Fetch new into ROB if space)
        if (this.rob.length < this.robSize) {
            const nextId = this.pc;
            const blueprint = this.program.find(p => p.id === nextId);

            if (blueprint) {
                // Issue it
                const instr = {
                    ...blueprint,
                    state: 'EXECUTING',
                    remaining: blueprint.latency
                };
                this.rob.push(instr);
                this.pc++;
                this.msg += `Issued Instr #${instr.id}.`;
            }
        }
    }

    get state() {
        return {
            cycle: this.cycle,
            rob: this.rob,
            retired: this.retiredInstructions,
            msg: this.msg,
            pc: this.pc
        };
    }
}
