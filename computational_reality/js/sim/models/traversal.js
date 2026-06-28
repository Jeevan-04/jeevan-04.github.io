
export class TraversalModel {
    constructor() {
        this.reset('TREE');
    }

    reset(mode = 'TREE') {
        this.mode = mode;
        this.cycle = 0;
        this.steps = 0;
        this.finished = false;
        this.msg = "Ready.";

        // Data: 1 to 15
        this.size = 15;
        this.items = [];
        for (let i = 1; i <= this.size; i++) this.items.push(i);

        // Tree Structure (Simple BST logic for visualization)
        // Implemented as an array of nodes where index is ID
        // Root is 8.
        this.root = this.buildTree(this.items, 0, this.items.length - 1);

        // Visitation Order
        this.visitQueue = [];
        if (mode === 'TREE') {
            this.generateInOrder(this.root); // Traversal order
        } else {
            // Array Order: Just linear 1..15
            // But wait, the Array is just the sorted nodes. 
            // So we visit index 0..14.
            this.visitQueue = this.items.map((val, idx) => ({ val, id: idx })); // Simplified
        }

        this.currentStepIndex = 0;
        this.visitedNodes = []; // List of IDs visited
        this.currentId = null;
    }

    buildTree(arr, start, end) {
        if (start > end) return null;
        const mid = Math.floor((start + end) / 2);
        const node = {
            id: mid, // Unique ID for viz
            val: arr[mid],
            left: this.buildTree(arr, start, mid - 1),
            right: this.buildTree(arr, mid + 1, end)
        };
        return node;
    }

    generateInOrder(node) {
        if (!node) return;
        this.generateInOrder(node.left);
        this.visitQueue.push({ id: node.id, val: node.val });
        this.generateInOrder(node.right);
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'STEP':
                if (!this.finished) this.step();
                return true;
            case 'RESET_ARRAY':
                this.reset('ARRAY');
                this.msg = "Mode: Linear Array Scan";
                return true;
            case 'RESET_TREE':
                this.reset('TREE');
                this.msg = "Mode: Tree Walk (Pointer Chase)";
                return true;
        }
        return false;
    }

    step() {
        this.steps++;

        // Get next target
        if (this.currentStepIndex >= this.visitQueue.length) {
            this.finished = true;
            this.msg = `Finished. Total Cycles: ${this.cycle}`;
            return;
        }

        const target = this.visitQueue[this.currentStepIndex];
        this.currentId = target.id; // For viz highlighting
        this.visitedNodes.push(target.id);

        // Cost Calc
        let cost = 0;
        if (this.mode === 'ARRAY') {
            cost = 1; // Prefetch
            this.msg = `Scanning ${target.val}... (1 Cycle)`;
        } else {
            cost = 20; // Dependent Load Latency
            this.msg = `Traversing to ${target.val}... (20 Cycles)`;
        }

        this.cycle += cost;
        this.currentStepIndex++;

        if (this.currentStepIndex >= this.visitQueue.length) {
            this.finished = true;
            this.msg = `Done! Total Cycles: ${this.cycle}`;
        }
    }

    get state() {
        return {
            mode: this.mode,
            cycle: this.cycle,
            root: this.root, // Full tree for rendering
            currentId: this.currentId,
            visited: this.visitedNodes,
            msg: this.msg,
            finished: this.finished
        };
    }
}
