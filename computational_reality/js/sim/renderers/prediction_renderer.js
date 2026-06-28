
export class PredictionRenderer {
    constructor(containerId) {
        console.log("PredictionRenderer: Mounting to", containerId);
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'STEP') {
                    this.callback({ type: 'STEP' });
                } else if (action === 'RESET') {
                    this.callback({ type: 'RESET' });
                }
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 22: The Oracle";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="STEP">Branch Now</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div class="pred-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff; min-height: 250px; display: flex; flex-direction: column;">
                
                <!-- Metrics -->
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px; border-radius: 4px;">
                    <div>Accuracy: <span id="pred-acc" style="font-weight: bold; color: blue;">100%</span></div>
                    <div>Mispredictions: <span id="pred-miss" style="font-weight: bold; color: red;">0</span></div>
                    <div>Cycles Lost: <span id="pred-lost" style="font-weight: bold;">0</span></div>
                </div>

                <div style="display: flex; flex: 1; gap: 20px;">
                    
                    <!-- Left: The Counter State -->
                    <div style="flex: 1; border: 1px solid #ccc; padding: 10px; border-radius: 8px; text-align: center;">
                        <div style="font-weight: bold; margin-bottom: 15px;">2-Bit Counter State</div>
                        <div id="counter-viz" style="display: flex; gap: 5px; justify-content: center;">
                            <!-- States: 0, 1, 2, 3 -->
                        </div>
                        <div id="counter-desc" style="margin-top: 10px; font-weight: bold;"></div>
                    </div>

                    <!-- Right: The Event Log -->
                    <div style="flex: 1; border: 1px solid #ccc; padding: 10px; border-radius: 8px; background: #fafafa;">
                        <div style="font-weight: bold; margin-bottom: 5px;">Outcome Last Branch</div>
                        <div id="pred-result" style="font-size: 14px; padding: 10px; text-align: center; height: 100px; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                            Ready.
                        </div>
                    </div>
                </div>

            </div>
        `;
    }

    render(state) {
        const accDisp = this.container.querySelector('#pred-acc');
        const missDisp = this.container.querySelector('#pred-miss');
        const lostDisp = this.container.querySelector('#pred-lost'); // Approximate
        const counterViz = this.container.querySelector('#counter-viz');
        const counterDesc = this.container.querySelector('#counter-desc');
        const resDisp = this.container.querySelector('#pred-result');

        if (!accDisp) return;

        accDisp.textContent = state.accuracy + "%";
        missDisp.textContent = state.misses;
        lostDisp.textContent = state.misses * 5; // Assumed 5 cycle penalty

        // Render Counter LEDs
        const states = [
            { val: 0, label: "Strong NT", color: "#FFCDD2" }, // Red
            { val: 1, label: "Weak NT", color: "#FFECB3" },   // Orange
            { val: 2, label: "Weak T", color: "#C8E6C9" },    // Light Green
            { val: 3, label: "Strong T", color: "#4CAF50" }   // Strong Green
        ];

        let html = '';
        states.forEach(s => {
            const isActive = (state.counter === s.val);
            const border = isActive ? '3px solid #333' : '1px solid #ccc';
            const opacity = isActive ? '1' : '0.3';
            const transform = isActive ? 'scale(1.1)' : 'scale(1)';

            html += `
                <div style="
                    width: 60px; height: 60px; 
                    background: ${s.color}; 
                    border: ${border}; 
                    border-radius: 50%;
                    opacity: ${opacity};
                    transform: ${transform};
                    display: flex; align-items: center; justify-content: center;
                    font-size: 10px; transition: all 0.2s;
                ">${s.val}<br>${isActive ? '(ACTIVE)' : ''}</div>
            `;
        });
        counterViz.innerHTML = html;
        counterDesc.textContent = states[state.counter].label;

        // Render Result
        if (state.lastResult) {
            if (state.lastResult.status === 'FLUSHING') {
                resDisp.innerHTML = `
                    <div style="color: red; font-weight: bold; font-size: 18px;">PIPELINE FLUSHING...</div>
                    <div>Cycles penalty left: ${state.lastResult.cyclesLeft}</div>
                `;
                resDisp.style.background = '#FFEBEE';
            } else {
                const { prediction, actual, outcome } = state.lastResult;
                const color = outcome === 'CORRECT' ? 'green' : 'red';
                const bg = outcome === 'CORRECT' ? '#E8F5E9' : '#FFEBEE';

                resDisp.innerHTML = `
                    <div>Pred: <strong>${prediction}</strong></div>
                    <div>Actual: <strong>${actual}</strong></div>
                    <div style="margin-top: 10px; font-weight: bold; color: ${color}; font-size: 16px;">${outcome}</div>
                `;
                resDisp.style.background = bg;
            }
        } else {
            resDisp.textContent = "Click 'Branch Now' to test.";
            resDisp.style.background = 'transparent';
        }
    }
}
