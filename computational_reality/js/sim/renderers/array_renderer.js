
export class ArrayRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                this.callback({ type: action });
            });
        });
    }

    setupUI() {
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">Lab 08: The Burst</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="READ_ARRAY">Read Array[0..3]</button>
                    <button class="sim-btn" data-action="READ_LIST">Read List(4 Nodes)</button>
                </div>
            </div>
            
            <div class="memory-map">
                <!-- RAM Grid -->
                <div class="ram-grid" id="ram-view"></div>
            </div>
            
            <div class="sim-metrics">
                Bus Transactions: <span id="bus-count" style="font-weight:bold;">0</span>
                <span id="speed-msg" style="margin-left:20px; color:#555;"></span>
            </div>
            
            <style>
                .memory-map {
                    background: #EEE; padding: 20px; display: flex; justify-content: center;
                }
                .ram-grid {
                    display: grid; grid-template-columns: repeat(8, 40px); grid-gap: 5px;
                }
                .mem-cell {
                    width: 40px; height: 40px; background: #FFF; border: 1px solid #CCC;
                    display: flex; align-items: center; justify-content: center; font-size: 10px; color: #AAA;
                    transition: background 0.3s;
                }
                .mem-cell.highlight {
                    background: #AFA; border-color: #0A0; color: #000; font-weight: bold;
                }
                .mem-cell.fetched {
                    background: #DDF; /* Cache Line Color */
                }
            </style>
        `;

        // Populate Grid (64 cells)
        const grid = this.container.querySelector('#ram-view');
        for (let i = 0; i < 64; i++) {
            const d = document.createElement('div');
            d.className = 'mem-cell';
            d.dataset.idx = i;
            d.textContent = i;
            grid.appendChild(d);
        }
    }

    render(state) {
        const cells = this.container.querySelectorAll('.mem-cell');
        const count = this.container.querySelector('#bus-count');
        const msg = this.container.querySelector('#speed-msg');

        // Reset
        cells.forEach(c => {
            c.className = 'mem-cell';
            c.textContent = c.dataset.idx;
        });

        if (state.mode === 'ARRAY') {
            // Contiguous: 0, 1, 2, 3
            // Visual cache line fetch: 0-7 (assuming line size 8 for visual scale)

            // Highlight target data
            [0, 1, 2, 3].forEach(i => {
                cells[i].classList.add('highlight');
                cells[i].textContent = "DAT";
            });

            // Highlight Fetched Block (0-7)
            for (let i = 0; i < 8; i++) {
                cells[i].classList.add('fetched');
            }

            count.textContent = "1 Fetch (Block 0-7)";
            count.style.color = "green";
            msg.textContent = "Super Effective! Neighbors fetched for free.";

        } else if (state.mode === 'LIST') {
            // Scattered: 0, 12, 35, 50
            const targets = [0, 18, 35, 60];

            targets.forEach(i => {
                cells[i].classList.add('highlight');
                cells[i].textContent = "DAT";

                // Fetch Block around it (i & ~7 .. i | 7)
                const start = Math.floor(i / 8) * 8;
                for (let b = start; b < start + 8; b++) {
                    if (b < 64) cells[b].classList.add('fetched');
                }
            });

            count.textContent = "4 Fetches";
            count.style.color = "red";
            msg.textContent = "Terrible! 4 trips to RAM. Wasted bandwidth.";
        }
    }
}
