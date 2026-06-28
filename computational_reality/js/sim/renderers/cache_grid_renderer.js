/*
 * CACHE_GRID_RENDERER.JS
 * Visualization:
 * - 4x16 Grid of blocks.
 * - Each row is a "Cache Line" (64 bytes).
 * - "Used" blocks light up Green.
 * - "Fetched" blocks light up Blue (Ghost).
 * - "Waste" is Blue blocks that are not Green.
 */

export class CacheGridRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.model = null;
        this.initializeDOM();
    }

    initializeDOM() {
        this.container.innerHTML = `
            <div class="cache-sim">
                <div class="sim-header"><span class="sim-title">Lab 11: The Cache Grid</span></div>
                <div class="cache-controls">
                    <button class="btn btn-primary" id="btn-stride-1">Read Array (Stride 1)</button>
                    <button class="btn btn-danger" id="btn-stride-16">Read List (Stride 16)</button>
                </div>
                <div class="cache-grid" id="grid-container">
                    <!-- 4 Rows of 16 blocks generated here -->
                </div>
                <div class="metrics-display">
                    <div class="metric">
                        <span class="label">Requested:</span>
                        <span class="value">4 items</span>
                    </div>
                    <div class="metric">
                        <span class="label">Fetched:</span>
                        <span class="value" id="fetched-val">0 items</span>
                    </div>
                    <div class="metric">
                        <span class="label">Waste:</span>
                        <span class="value" id="waste-val">0%</span>
                    </div>
                </div>
            </div>
        `;

        // Generate Grid
        const grid = this.container.querySelector('#grid-container');
        for (let r = 0; r < 4; r++) {
            let row = document.createElement('div');
            row.className = 'cache-row';
            // Label
            let label = document.createElement('div');
            label.className = 'row-label';
            label.innerText = `Line ${r}`;
            row.appendChild(label);

            for (let c = 0; c < 16; c++) {
                let cell = document.createElement('div');
                cell.className = 'cache-cell';
                cell.dataset.idx = r * 16 + c;
                row.appendChild(cell);
            }
            grid.appendChild(row);
        }

        // Bind events
        this.container.querySelector('#btn-stride-1').onclick = () => {
            window.sim.input(this.container.id, { type: 'READ', stride: 1 });
        };
        this.container.querySelector('#btn-stride-16').onclick = () => {
            window.sim.input(this.container.id, { type: 'READ', stride: 16 });
        };
    }

    bindInput(callback) {
        this.inputCallback = callback;

        const bindBtn = (id, payload) => {
            const btn = this.container.querySelector(id);
            if (btn) {
                const newBtn = btn.cloneNode(true);
                btn.parentNode.replaceChild(newBtn, btn);
                newBtn.addEventListener('click', () => {
                    if (this.inputCallback) this.inputCallback(payload);
                });
            }
        };

        bindBtn('#btn-stride-1', { type: 'READ', stride: 1 });
        bindBtn('#btn-stride-16', { type: 'READ', stride: 16 });
    }

    render(model) {
        const cells = this.container.querySelectorAll('.cache-cell');

        // Reset styles
        cells.forEach(cell => {
            cell.className = 'cache-cell'; // reset
        });

        // Apply Fetched (Blue)
        model.fetchedSlots.forEach(idx => {
            if (cells[idx]) cells[idx].classList.add('fetched');
        });

        // Apply Used (Green) - Overrides/Additively mixes
        model.highlightedSlots.forEach(idx => {
            if (cells[idx]) cells[idx].classList.add('used');
        });

        // Update Metrics
        const wastePercent = model.transfers > 0 ? Math.round((model.waste / model.transfers) * 100) : 0;
        this.container.querySelector('#fetched-val').innerText = `${model.transfers} items`;
        this.container.querySelector('#waste-val').innerText = `${wastePercent}%`;
        this.container.querySelector('#waste-val').style.color = wastePercent > 50 ? 'red' : 'green';
    }
}
