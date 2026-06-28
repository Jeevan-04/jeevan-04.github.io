
export class StackRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;

        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'PUSH') {
                    // Generate a random value or predictable one
                    const val = Math.floor(Math.random() * 0xFFFFFF);
                    this.callback({ type: 'PUSH', value: val });
                } else if (action === 'POP') {
                    this.callback({ type: 'POP' });
                } else if (action === 'RESET') {
                    this.callback({ type: 'RESET' });
                }
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 06: The Stack Frame";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="PUSH">PUSH (Alloc)</button>
                    <button class="sim-btn" data-action="POP">POP (Free)</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div class="stack-container" style="display: flex; justify-content: center; background: #EEE; padding: 20px;">
                <!-- Stack Visual -->
                <div class="memory-lane" style="position: relative; width: 200px; border: 2px solid #333; background: #FFF;">
                    <!-- Rows injected here -->
                    <div id="stack-rows"></div>
                </div>
                
                <!-- SP Pointer Lane -->
                <div class="pointer-lane" style="position: relative; width: 100px; margin-left: 20px;">
                    <div id="sp-arrow" style="position: absolute; left: 0; transition: top 0.2s ease-out; font-weight: bold; color: red;">
                        &larr; SP
                    </div>
                </div>
            </div>
            
            <style>
                .stack-row {
                    height: 30px; border-bottom: 1px solid #CCC; display: flex; align-items: center; justify-content: space-between; padding: 0 10px; font-family: monospace;
                }
                .stack-row.active {
                    background-color: #DDF;
                }
                .stack-row.ghost {
                    color: #BBB; background-color: #F8F8F8;
                }
                .addr-label { color: #888; font-size: 10px; }
            </style>
        `;
    }

    render(state) {
        const rowsContainer = this.container.querySelector('#stack-rows');

        // Rebuild rows if needed (or just update) - simplistic rebuild for now
        let html = '';

        // Render from Top (High Address) to Bottom (Low Address)
        // Array index 15 is High Addr.
        // Array index 0 is Low Addr.
        // We want High Addr at the TOP visually? 
        // Actually, usually Stack diagrams show High Addr at top growing down, or Low Addr at top.
        // Let's standard: High Addresses at Top. Growth moves DOWN.

        for (let i = state.size - 1; i >= 0; i--) {
            const val = state.memory[i] || 0;
            const hexVal = "0x" + val.toString(16).toUpperCase().padStart(6, '0');

            // Logic: 
            // If i >= state.sp: It is "Active" (Allocated).
            // If i < state.sp: It is "Free" (Ghost if has value).
            // Wait, SP points to the TOP item.
            // Items at indices >= SP are valid. 
            // Items at indices < SP are free space (growing downwards... wait)

            // Correction:
            // sp starts at 16.
            // Push -> sp becomes 15. Item at 15 is written.
            // So Valid Range is [sp, size-1].

            let className = "stack-row";
            if (i >= state.sp) {
                className += " active";
            } else if (val !== 0) {
                className += " ghost"; // It's free space but has data!
            }

            html += `
                <div class="${className}" style="height: 30px;">
                    <span class="addr-label">0x${(0x1000 + i * 4).toString(16).toUpperCase()}</span>
                    <span>${val === 0 ? '-' : hexVal}</span>
                </div>
            `;
        }

        rowsContainer.innerHTML = html;

        // Update SP Arrow Position
        // Top of container corresponds to Index 15.
        // Each row is 30px (plus borders approx).
        // Let's calculate offset.
        // Index 16 (Empty) -> Top 0px.
        // Index 15 -> Top 30px.
        // Index sp -> Top (size - sp) * 30px.

        const rowHeight = 31; // 30px + 1px border
        const topOffset = (state.size - state.sp) * rowHeight;

        const arrow = this.container.querySelector('#sp-arrow');
        arrow.style.top = (topOffset + 5) + "px"; // +5 to center vertically in target row
        arrow.innerHTML = `&larr; SP (0x${(0x1000 + state.sp * 4).toString(16).toUpperCase()})`;
    }
}
