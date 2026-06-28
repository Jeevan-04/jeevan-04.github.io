
export class MispredictionRenderer {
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
        const title = this.container.dataset.title || "Lab 23: The Sorting Anomaly";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET_SORTED">Load Sorted Data</button>
                    <button class="sim-btn" data-action="RESET_RANDOM">Load Random Data</button>
                    <button class="sim-btn" data-action="STEP">Step</button>
                    <button class="sim-btn" data-action="RUN_ALL">Run All</button>
                </div>
            </div>
            
            <div class="mis-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff; display: flex; flex-direction: column; gap: 20px;">
                
                <!-- Metrics -->
                <div style="display: flex; justify-content: space-between; background: #EEE; padding: 10px; border-radius: 4px;">
                    <div>Mode: <span id="mis-mode" style="font-weight: bold;">SORTED</span></div>
                    <div>Total Cycles: <span id="mis-cycles" style="font-weight: bold;">0</span></div>
                    <div>Accuracy: <span id="mis-acc" style="font-weight: bold; color: blue;">100%</span></div>
                </div>

                <!-- Visualization -->
                <div style="flex: 1; border: 1px solid #ccc; padding: 15px; border-radius: 8px; min-height: 150px; text-align:center;">
                    <div style="margin-bottom: 10px; font-weight: bold; font-size: 14px;">Running: if (data[i] >= 50) sum++</div>
                    
                    <div id="mis-viz" style="display: flex; gap: 2px; justify-content: center; align-items: flex-end; height: 100px; margin-bottom: 10px;">
                        <!-- Bars injected here -->
                    </div>
                    
                    <div id="mis-msg" style="height: 20px; color: #555;">Ready.</div>
                </div>

            </div>
        `;
    }

    render(state) {
        const modeDisp = this.container.querySelector('#mis-mode');
        const cycDisp = this.container.querySelector('#mis-cycles');
        const accDisp = this.container.querySelector('#mis-acc');
        const viz = this.container.querySelector('#mis-viz');
        const msg = this.container.querySelector('#mis-msg');

        if (!modeDisp) return;

        modeDisp.textContent = state.mode;
        cycDisp.textContent = state.cycles;
        // Make high cycle count red (bad)
        cycDisp.style.color = state.cycles > 400 ? 'red' : 'green';
        accDisp.textContent = state.accuracy + "%";
        msg.textContent = state.msg;

        // Render History Bars
        // We show the last N items processed
        // Green bar = Correct, Red bar = Miss (Taller/Fatter)
        let html = '';
        state.history.forEach(h => {
            const color = h.correct ? '#4CAF50' : '#F44336';
            const height = h.correct ? 20 : 60; // Misses look painful
            const width = h.correct ? 10 : 15;
            html += `
                <div style="
                    width: ${width}px; 
                    height: ${height}px; 
                    background: ${color}; 
                    border-radius: 2px;
                " title="Val: ${h.val}, Pred: ${h.prediction}"></div>
             `;
        });

        // Fill remaining space with emptiness
        if (state.history.length === 0) {
            html = '<div style="color:#aaa; align-self:center;">Running...</div>';
        }

        viz.innerHTML = html;
    }
}
