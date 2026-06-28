
export class BinarySearchRenderer {
    constructor(containerId) {
        console.log("BinarySearchRenderer: Initializing...");
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error("BinarySearchRenderer: Container not found:", containerId);
            return;
        }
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
        const title = this.container.dataset.title || "Lab 26: The Crossover Point";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET_LINEAR_SMALL">Linear (N=16)</button>
                    <button class="sim-btn" data-action="RESET_BINARY_SMALL">Binary (N=16)</button>
                    <button class="sim-btn" data-action="RESET_LINEAR_LARGE">Linear (N=256)</button>
                    <button class="sim-btn" data-action="RESET_BINARY_LARGE">Binary (N=256)</button>
                    <button class="sim-btn" data-action="STEP">Step</button>
                </div>
            </div>
            
            <div class="bs-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff;">
                
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px;">
                    <div>Mode: <span id="bs-mode" style="font-weight: bold;">LINEAR</span></div>
                    <div>N: <span id="bs-size">64</span></div>
                    <div>Cycles: <span id="bs-cycles" style="font-weight: bold; color: blue;">0</span></div>
                </div>

                <div id="bs-viz" style="
                    display: flex; 
                    gap: 1px; 
                    flex-wrap: wrap; 
                    margin-bottom: 20px; 
                    max-height: 200px; 
                    overflow-y: auto;
                ">
                    <!-- Blocks injected here -->
                </div>
                
                <div id="bs-msg" style="text-align: center; font-style: italic; color: #555;">Ready.</div>
                
                <div style="margin-top: 15px; font-size: 11px; color: #888;">
                     * Linear Step = 1 Cycle (Prefetched). <br>
                     * Binary Jump = 20 Cycles (Branch Prediction + Latency).
                </div>
            </div>
        `;
    }

    render(state) {
        const modeDisp = this.container.querySelector('#bs-mode');
        const sizeDisp = this.container.querySelector('#bs-size');
        const cycDisp = this.container.querySelector('#bs-cycles');
        const viz = this.container.querySelector('#bs-viz');
        const msg = this.container.querySelector('#bs-msg');

        if (!modeDisp) return;

        modeDisp.textContent = state.mode;
        sizeDisp.textContent = state.size;
        cycDisp.textContent = state.cycle;
        msg.textContent = state.msg;

        // Render Blocks
        // To avoid DOM thrashing on large N, strictly string build
        let html = '';
        const limitRender = 256; // Cap rendering for safety?

        for (let i = 0; i < state.size; i++) {
            let color = '#DDD';

            if (i === state.target) color = '#FFD54F'; // Target Gold

            // Visited
            const visited = state.history.find(h => h.idx === i);
            if (visited) {
                // Linear visits are green (cheap), Binary visits are Red (expensive)
                color = state.mode === 'LINEAR' ? '#C8E6C9' : '#EF9A9A';
            }

            // Current Highlight
            let border = 'none';
            if (state.current === i) {
                border = '2px solid black';
                color = '#FFF';
            }

            // Binary Search Scope Dimming
            if (state.mode === 'BINARY') {
                if (i < state.low || i > state.high) {
                    color = '#F5F5F5'; // Dimmed
                }
            }

            html += `<div style="width: 10px; height: 20px; background: ${color}; border: ${border}; flex-shrink: 0;"></div>`;
        }

        viz.innerHTML = html;

        // Color cycles based on efficiency context
        // For Small N: Linear is usually better (Green count), Binary worse (Red count)
        // For Large N: Linear explodes (Red count), Binary stays low (Green count)
        const isGood = (state.size < 30 && state.cycle < 50) || (state.size > 100 && state.cycle < 200);
        cycDisp.style.color = isGood ? 'green' : 'red';
    }
}
