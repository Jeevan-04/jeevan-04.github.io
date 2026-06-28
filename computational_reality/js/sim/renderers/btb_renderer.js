
export class BtbRenderer {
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
        const title = this.container.dataset.title || "Lab 24: Polymorphism Cost";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET_MONO">Mono</button>
                    <button class="sim-btn" data-action="RESET_POLY">Poly</button>
                    <button class="sim-btn" data-action="RESET_MEGA">Mega</button>
                    <button class="sim-btn" data-action="STEP">Call Function</button>
                </div>
            </div>
            
            <div class="btb-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff;">
                
                <!-- BTB State -->
                <div style="text-align: center; margin-bottom: 20px;">
                    <div style="font-size: 12px; color: #666; margin-bottom: 5px;">BRANCH TARGET BUFFER (What CPU Expects)</div>
                    <div id="btb-target" style="
                        display: inline-block; 
                        padding: 10px 20px; 
                        background: #333; 
                        color: #FFF; 
                        font-weight: bold; 
                        border-radius: 4px;
                        min-width: 150px;
                    ">Empty</div>
                </div>

                <!-- Visualization -->
                <div style="display: flex; gap: 10px; height: 120px; align-items: flex-end; justify-content: flex-start; overflow-x: auto; padding: 10px; border: 1px solid #eee; background: #fafafa;" id="btb-viz">
                    <!-- Bars -->
                </div>

                <!-- Stats -->
                <div style="margin-top: 15px; display: flex; justify-content: space-between; font-size: 12px; color: #555;">
                    <div>Calls: <span id="btb-calls">0</span></div>
                    <div>Mispredictions: <span id="btb-miss">0</span></div>
                    <div>Avg Delay: <span id="btb-delay">0</span> cyc</div>
                </div>
                <div id="btb-msg" style="margin-top: 5px; text-align: center; font-style: italic; color: #888;">Ready.</div>
            </div>
        `;
    }

    render(state) {
        const btbDisp = this.container.querySelector('#btb-target');
        const viz = this.container.querySelector('#btb-viz');
        const msg = this.container.querySelector('#btb-msg');
        const callsDisp = this.container.querySelector('#btb-calls');
        const missDisp = this.container.querySelector('#btb-miss');
        const delayDisp = this.container.querySelector('#btb-delay');

        if (!btbDisp) return;

        // Render BTB State
        btbDisp.textContent = state.btb || "Unknown";
        btbDisp.style.background = state.btb ? '#2196F3' : '#333';

        // Stats
        callsDisp.textContent = state.calls;
        missDisp.textContent = state.misses;
        const avg = state.calls === 0 ? 0 : (state.cycle / state.calls).toFixed(1);
        delayDisp.textContent = avg;
        delayDisp.style.color = avg > 2 ? 'red' : 'green';

        msg.textContent = state.msg;

        // Render Stream
        // Shapes instead of just bars?
        // Square, Circle, Triangle logic
        let html = '';
        state.history.forEach(h => {
            const color = h.correct ? '#4CAF50' : '#F44336';
            const border = h.correct ? 'none' : '2px solid red';

            // Simple ASCII representation of types
            let label = '?';
            if (h.target.includes('Square')) label = '■';
            if (h.target.includes('Circle')) label = '●';
            if (h.target.includes('Triangle')) label = '▲';
            if (h.target.includes('Hexagon')) label = '⬢';

            html += `
                <div style="
                    width: 30px; 
                    height: 30px; 
                    background: ${h.correct ? '#E8F5E9' : '#FFEBEE'}; 
                    color: ${color};
                    border: ${border};
                    border-radius: 4px;
                    display: flex;
                    align-items: center; justify-content: center;
                    font-size: 18px;
                    flex-shrink: 0;
                " title="${h.target} (${h.correct ? 'Hit' : 'Miss'})">${label}</div>
             `;
        });

        viz.innerHTML = html;
        // Auto scroll to right
        viz.scrollTop = viz.scrollHeight;
    }
}
