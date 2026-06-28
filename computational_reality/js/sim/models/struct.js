
export class StructModel {
    constructor() {
        this.fields = [];
        this.layout = [];
        this.totalSize = 0;

        // Define available logic types
        // 1 = char, 2 = short, 4 = int, 8 = long

        // Initial BAD layout: char, int, char
        this.fields = [
            { id: 'a', type: 'char', size: 1, color: '#F99' },
            { id: 'b', type: 'int', size: 4, color: '#99F' },
            { id: 'c', type: 'char', size: 1, color: '#9F9' }
        ];

        this.recalculate();
    }

    reset() {
        // Reset to bad layout
        this.fields = [
            { id: 'a', type: 'char', size: 1, color: '#F99' },
            { id: 'b', type: 'int', size: 4, color: '#99F' },
            { id: 'c', type: 'char', size: 1, color: '#9F9' }
        ];
        this.recalculate();
    }

    update(action) {
        if (!action) return false;

        switch (action.type) {
            case 'LAYOUT_BAD':
                this.fields = [
                    { id: 'a', type: 'char', size: 1, color: '#F99' },
                    { id: 'b', type: 'int', size: 4, color: '#99F' },
                    { id: 'c', type: 'char', size: 1, color: '#9F9' }
                ];
                this.recalculate();
                return true;

            case 'LAYOUT_GOOD':
                // Sorted Biggest to Smallest
                this.fields = [
                    { id: 'b', type: 'int', size: 4, color: '#99F' },
                    { id: 'a', type: 'char', size: 1, color: '#F99' },
                    { id: 'c', type: 'char', size: 1, color: '#9F9' }
                ];
                this.recalculate();
                return true;
        }
        return false;
    }

    recalculate() {
        this.layout = [];
        let offset = 0;

        // Alignment rules:
        // char (1) aligns to 1
        // short (2) aligns to 2
        // int (4) aligns to 4

        // Overall struct size must be multiple of largest alignment (4)
        let maxAlign = 1;

        this.fields.forEach(f => {
            const align = f.size;
            if (align > maxAlign) maxAlign = align;

            // Add padding if needed
            while (offset % align !== 0) {
                this.layout.push({ type: 'PAD', size: 1 });
                offset++;
            }

            // Add Field
            this.layout.push({ type: 'FIELD', field: f, offset: offset });
            offset += f.size;
        });

        // Tail Padding (Structure size must be multiple of max alignment)
        while (offset % maxAlign !== 0) {
            this.layout.push({ type: 'PAD', size: 1 });
            offset++;
        }

        this.totalSize = offset;
    }

    get state() {
        return {
            layout: this.layout,
            totalSize: this.totalSize
        };
    }
}
