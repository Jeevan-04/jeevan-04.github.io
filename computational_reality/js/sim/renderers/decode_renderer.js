
export class DecodeRenderer {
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
                this.callback({ type: action });
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 35: The Funnel";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET">Reset</button>
                    <button class="sim-btn" data-action="TICK">Clock Step</button>
                </div>
            </div>
            
            <div style="padding: 15px; background: #fff; border: 1px solid #ddd;">
                
                <div style="display: flex; gap: 10px; margin-bottom: 20px;">
                    <button class="sim-btn" data-action="ADD_SIMPLE" style="flex: 1; background: #e8f5e9; border-color: #4CAF50;">+ Add Simple (RISC)</button>
                    <button class="sim-btn" data-action="ADD_COMPLEX" style="flex: 1; background: #ffebee; border-color: #F44336;">+ Add Complex (CISC)</button>
                </div>

                <div style="display: flex; align-items: center; justify-content: space-between;">
                    
                    <!-- Input Queue -->
                    <div style="width: 60px; height: 150px; border: 1px solid #ccc; display: flex; flex-direction: column-reverse; padding: 2px; overflow: hidden; background: #f0f0f0;">
                         <div style="font-size: 10px; text-align: center; color: #888;">FETCH Q</div>
                         <div id="dec-in" style="display: flex; flex-direction: column-reverse; gap: 2px;"></div>
                    </div>

                    <div style="font-size: 20px; color: #888;">&rarr;</div>

                    <!-- The Funnel (Decoders) -->
                    <div style="width: 100px; height: 100px; border: 4px solid #333; border-radius: 10px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #eee;">
                         <div style="font-size: 10px; font-weight: bold;">DECODER (Width 4)</div>
                         <div style="font-size: 8px; color: #666; margin-top: 5px;">Translate &rarr; µops</div>
                    </div>

                    <div style="font-size: 20px; color: #888;">&rarr;</div>

                    <!-- Output Queue -->
                    <div style="width: 60px; height: 150px; border: 1px solid #ccc; display: flex; flex-direction: column-reverse; padding: 2px; overflow: hidden; background: #f0f0f0;">
                         <div style="font-size: 10px; text-align: center; color: #888;">µOP Q</div>
                         <div id="dec-out" style="display: flex; flex-direction: column-reverse; gap: 2px;"></div>
                    </div>

                </div>

                <div style="margin-top: 20px; text-align: center;">
                    <span style="font-weight: bold; font-size: 14px;">IPC: <span id="dec-ipc">0.00</span></span>
                </div>

                <div id="dec-msg" style="margin-top: 10px; font-style: italic; color: #666; font-size: 12px; text-align: center;">Ready.</div>
            </div>
        `;
    }

    render(state) {
        const inEl = this.container.querySelector('#dec-in');
        const outEl = this.container.querySelector('#dec-out');
        const msgEl = this.container.querySelector('#dec-msg');
        const ipcEl = this.container.querySelector('#dec-ipc');

        if (!inEl) return;
        msgEl.textContent = state.msg;
        ipcEl.textContent = state.stats.ipc;

        // Render Input Queue (Limit to 8 visible)
        inEl.innerHTML = state.inputQueue.slice(0, 8).map(item => `
            <div style="height: 15px; background: ${item.color}; border: 1px solid #000; font-size: 8px; display: flex; align-items: center; justify-content: center; color: white;">
                ${item.type === 'SIMPLE' ? 'S' : 'C'}
            </div>
        `).join('');

        // Render Output Queue (Limit to 8 visible)
        // Note: Output queue items also have colors.
        // We visualize µops. Simple = 1 block. Complex = 4 blocks exploded?
        // Let's just show processed items.
        outEl.innerHTML = state.outputQueue.slice(-8).map(item => {
            // If complex, we might show a bigger block or 4 small blocks.
            // Let's just show 1 block that says "4µ".
            const label = item.type === 'SIMPLE' ? '1µ' : `${item.uops}µ`;
            return `
                <div style="height: 15px; background: ${item.color}; opacity: 0.7; border: 1px solid #000; font-size: 8px; display: flex; align-items: center; justify-content: center; color: white;">
                    ${label}
                </div>
             `;
        }).join('');
    }
}
