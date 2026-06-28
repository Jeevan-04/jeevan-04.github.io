
export class HistoryRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelector('[data-action="TAKEN"]').addEventListener('click', () => {
            this.callback({ type: 'BRANCH_TAKEN' });
        });
        this.container.querySelector('[data-action="NOT_TAKEN"]').addEventListener('click', () => {
            this.callback({ type: 'BRANCH_NOT_TAKEN' });
        });
        this.container.querySelector('[data-action="RESET"]').addEventListener('click', () => {
            this.callback({ type: 'RESET' });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 36: The CPU Remembers";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET">Reset</button>
                    <div style="font-size: 11px; margin-left: 10px; color: #666;">Accuracy: <span id="hist-acc">-</span></div>
                </div>
            </div>
            
            <div style="padding: 15px; background: #fff; border: 1px solid #ddd;">
                
                <div style="display: flex; gap: 20px; justify-content: center; margin-bottom: 20px;">
                    <div style="text-align: center;">
                        <div class="box-label">Your Next Move?</div>
                        <div style="font-size: 14px; margin-bottom: 5px; font-weight: bold; color: #555;">CPU Predicts: <span id="hist-pred" style="color: #2196F3;">-</span></div>
                        <button class="sim-btn" data-action="TAKEN" style="width: 100px; background: #E8F5E9; border-color: #4CAF50;">TAKEN</button>
                        <button class="sim-btn" data-action="NOT_TAKEN" style="width: 100px; background: #ffebee; border-color: #F44336;">NOT TAKEN</button>
                    </div>
                </div>

                <div style="display: flex; gap: 20px; align-items: flex-start;">
                    
                    <!-- GHR (Index) -->
                    <div style="flex: 1; text-align: center;">
                        <div class="box-label">History (GHR)</div>
                        <div id="hist-ghr" style="
                            font-family: monospace; font-size: 24px; letter-spacing: 5px; 
                            background: #333; color: #0f0; padding: 10px; border-radius: 4px;
                        ">0000</div>
                        <div style="font-size: 10px; color: #888; margin-top: 5px;">Indices the Table &rarr;</div>
                    </div>

                    <!-- PHT (Table) -->
                    <div style="flex: 2; border: 1px solid #ccc; max-height: 250px; overflow-y: auto; position: relative;">
                        <div class="box-label" style="position: sticky; top: 0; background: #fff; border-bottom: 1px solid #eee; width: 100%;">Pattern History Table</div>
                        <div id="hist-pht" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 2px; padding: 5px;">
                            <!-- Injected -->
                        </div>
                    </div>
                </div>

                <div id="hist-msg" style="margin-top: 15px; font-style: italic; color: #666; font-weight: bold; text-align: center;">Ready.</div>
            </div>
        `;
    }

    render(state) {
        const ghrEl = this.container.querySelector('#hist-ghr');
        const phtEl = this.container.querySelector('#hist-pht');
        const accEl = this.container.querySelector('#hist-acc');
        const predEl = this.container.querySelector('#hist-pred');
        const msgEl = this.container.querySelector('#hist-msg');

        if (!ghrEl) return;

        // Format Binary GHR
        const bin = state.ghr.toString(2).padStart(state.ghrBits, '0');
        ghrEl.textContent = bin;

        accEl.textContent = state.accuracy;
        predEl.textContent = state.prediction;
        msgEl.textContent = state.msg;

        // Render PHT
        // 16 entries. Grid.
        // Highlight the one matching GHR.

        const states = ["Strong NT", "Weak NT", "Weak T", "Strong T"];
        const colors = ["#ffcdd2", "#ffebee", "#E8F5E9", "#C8E6C9"]; // Red to Green scale

        phtEl.innerHTML = state.pht.map((val, idx) => {
            const isTarget = (idx === state.ghr);
            const border = isTarget ? '2px solid #2196F3' : '1px solid #eee';
            const bg = isTarget ? '#e3f2fd' : colors[val]; // Highlight wins over state color for background? Or combine?
            // Actually, let's keep state color but add thick border for active

            return `
                <div style="
                    border: ${border}; background: ${colors[val]}; 
                    padding: 5px; font-size: 10px; text-align: center;
                    ${isTarget ? 'transform: scale(1.05); z-index: 10; box-shadow: 0 0 5px rgba(0,0,0,0.2);' : 'opacity: 0.6;'}
                ">
                    <div style="font-weight: bold; font-family: monospace;">${idx.toString(2).padStart(4, '0')}</div>
                    <div>${states[val]}</div>
                </div>
            `;
        }).join('');

        // Visual Feedback for Result
        if (state.lastAction) {
            if (state.lastAction.result === 'CORRECT') msgEl.style.color = 'green';
            else msgEl.style.color = 'red';
        }
    }
}
