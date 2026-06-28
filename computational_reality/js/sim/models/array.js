
export class ArrayModel {
    constructor() {
        // Layout: 0 = Array (Contiguous), 1 = List (Scattered)
        this.mode = null;
        this.fetches = 0;
        this.itemsRead = 0;
    }

    reset() {
        this.mode = null;
        this.fetches = 0;
        this.itemsRead = 0;
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'READ_ARRAY':
                this.reset();
                this.mode = 'ARRAY';
                // Pedagogy: Reading 4 items (16 bytes). Fits in 1 Cache Line (64 bytes).
                this.fetches = 1;
                this.itemsRead = 4;
                return true;

            case 'READ_LIST':
                this.reset();
                this.mode = 'LIST';
                // Pedagogy: Reading 4 items, scattered. 4 Cache Lines.
                this.fetches = 4;
                this.itemsRead = 4;
                return true;
        }
        return false;
    }

    get state() {
        return {
            mode: this.mode,
            fetches: this.fetches
        };
    }
}
