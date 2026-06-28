
export class TreeModel {
    constructor() {
        this.mode = 'BST'; // 'BST' or 'BTREE'
        this.reset();
    }

    reset() {
        this.cycles = 0;
        this.path = [];
        this.target = 42;
        this.msg = "Ready to search.";

        // We will mock the structure for consistent visualization and specific physics lessons.
        // We don't need a real dynamic tree for the lesson, we need a specific shape that proves the point.
        // Data set: 1, 10, 20, 30, 42, 50, 60, 70, 80, 90, 99

        this.data = [1, 10, 20, 30, 42, 50, 60, 70, 80, 90, 99];
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'MODE_BST':
                this.mode = 'BST';
                this.reset();
                return true;
            case 'MODE_BTREE':
                this.mode = 'BTREE';
                this.reset();
                return true;
            case 'SEARCH':
                this.reset();
                this.target = action.value || 42;

                if (this.mode === 'BST') {
                    // Simulate BST Search (Depth)
                    // Root: 50
                    // < 50: 20
                    // > 20: 30
                    // > 30: 42 (Found)
                    // Hops: 4.

                    // Let's hardcode a path for the demo "Search 42" to ensure visual clarity
                    // Or implement simple logic.
                    // BST Structure Logic:
                    //        50
                    //     /      \
                    //    20       80
                    //   /  \     /  \
                    //  10  30   70  90
                    // /      \
                    // 1      42

                    this.path = [50, 20, 30, 42];
                    this.cycles = this.path.length * 200; // 200 cycles per hop (Pointer Chase)
                    this.msg = `Found ${this.target}. Depth: 4. Dependent Loads: 4. Total Wait: ~800 Cycles.`;

                } else {
                    // Simulate B-Tree Search (Width)
                    // Node 1: [20, 50, 80]
                    // Target 42 is between 20 and 50.
                    // Child 1: [30, 42]
                    // Found at index 1.

                    // Hops: 2.
                    this.path = [
                        { keys: [20, 50, 80], highlight: '20-50' }, // Root
                        { keys: [30, 42], highlight: 42 }       // Leaf
                    ];

                    // Cost: 2 hops * 200 cycles (Main Ram) + Scans (L1 Cache - Fast)
                    this.cycles = (2 * 200) + (3 * 1);
                    this.msg = `Found ${this.target}. Depth: 2. Dependent Loads: 2. High Fan-out saved us. Total Wait: ~400 Cycles.`;
                }
                return true;

            case 'RESET':
                this.reset();
                return true;
        }
        return false;
    }

    get state() {
        return {
            mode: this.mode,
            path: this.path,
            cycles: this.cycles,
            msg: this.msg,
            target: this.target
        };
    }
}
