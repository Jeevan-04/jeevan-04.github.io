
export class SearchRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action) this.callback({ type: action });
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 25: The Cost of Looking";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET_ARRAY">Array Scan</button>
                    <button class="sim-btn" data-action="RESET_LINKED">List Scan</button>
                    <button class="sim-btn" data-action="STEP">Step</button>
                </div>
            </div>
            
            <div class="search-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff;">
                
                <!-- Metrics -->
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px; border-radius: 4px;">
                    <div>Mode: <span id="search-mode" style="font-weight: bold;">ARRAY</span></div>
                    <div>Items: <span id="search-n">20</span></div>
                    <div>Total Cycles: <span id="search-cycles" style="font-weight: bold; color: blue;">0</span></div>
                </div>

                <!-- Memory Viz -->
                <div class="memory-strip" style="display: flex; gap: 5px; flex-wrap: wrap; margin-bottom: 20px;" id="search-viz">
                    <!-- Blocks -->
                </div>

                <div id="search-msg" style="text-align: center; color: #666; font-style: italic;">Ready.</div>

                <div style="margin-top: 15px; font-size: 11px; color: #888;">
                    * Array Scan takes 1 cycle/item (Prefetcher wins).
                    <br>
                    * List Scan takes 20 cycles/item (Latency loses).
                </div>
            </div>
        `;
    }

    render(state) {
        const modeDisp = this.container.querySelector('#search-mode');
        const cycDisp = this.container.querySelector('#search-cycles');
        const viz = this.container.querySelector('#search-viz');
        const msg = this.container.querySelector('#search-msg');

        if (!modeDisp) return;

        modeDisp.textContent = state.mode;
        // Color code cycles: Green if low (Array), Red if high (Linked)
        const isHigh = state.cycle > 100;
        cycDisp.textContent = state.cycle;
        cycDisp.style.color = isHigh ? 'red' : 'green';
        msg.textContent = state.msg;

        // Render Memory Blocks
        let html = '';
        state.items.forEach((item, idx) => {
            let color = '#EEE'; // Pending
            let border = '1px solid #CCC';

            if (idx < state.currentIndex) {
                // Visited
                color = state.mode === 'ARRAY' ? '#C8E6C9' : '#FFCDD2'; // Green or Red
                border = state.mode === 'ARRAY' ? '1px solid #4CAF50' : '1px solid #F44336';
            } else if (idx === state.currentIndex) {
                // Current
                color = '#FFF9C4'; // Yellow
                border = '2px solid orange';
            }

            // In Linked mode, maybe show an arrow or scatter them?
            // For now, keep it linear but color-coded by cost

            html += `
                <div style="
                    width: 30px; height: 30px; 
                    background: ${color}; 
                    border: ${border}; 
                    display: flex; align-items: center; justify-content: center;
                    font-size: 10px;
                    border-radius: 4px;
                " title="Addr: 0x${item.addr.toString(16)}">${item.val}</div>
            `;
        });
        viz.innerHTML = html;
    }
}
