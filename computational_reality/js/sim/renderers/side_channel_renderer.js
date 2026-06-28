
export class SideChannelRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;

        this.container.querySelector('[data-action="SPECULATE"]').addEventListener('click', () => {
            this.callback({ type: 'SPECULATE' });
        });

        this.container.querySelectorAll('.probe-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const addr = parseInt(e.target.dataset.addr);
                this.callback({ type: 'MEASURE', addr });
            });
        });

        this.container.querySelector('[data-action="RESET"]').addEventListener('click', () => {
            this.callback({ type: 'RESET' });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 38: The Side Channel";

        // Generate probe buttons 0-7
        const buttons = Array.from({ length: 8 }, (_, i) =>
            `<button class="sim-btn probe-btn" data-addr="${i}" style="width: 30px; font-size: 10px; padding: 5px;">${i}</button>`
        ).join(' ');

        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div style="padding: 15px; background: #fff; border: 1px solid #ddd;">
                
                <div style="margin-bottom: 20px; text-align: center;">
                    <div class="box-label">1. The Victim</div>
                    <button class="sim-btn" data-action="SPECULATE" style="background: #e3f2fd; border-color: #2196F3; width: 200px;">
                        Run Speculative Code
                    </button>
                    <div style="font-size: 10px; color: #666; margin-top: 5px;">(Reads Secret -> Touches Cache)</div>
                </div>

                <div style="margin-bottom: 20px; text-align: center;">
                    <div class="box-label">2. The Attacker (Measure Access Time)</div>
                    <div style="display: flex; justify-content: center; gap: 5px; margin-top: 5px;">
                        ${buttons}
                    </div>
                </div>

                <!-- Timing Visualization -->
                <div style="border: 1px solid #eee; padding: 10px; min-height: 100px;">
                    <div class="box-label">Timing Log</div>
                    <div id="sc-log" style="display: flex; flex-direction: column; gap: 5px; margin-top: 5px;">
                        <!-- Bars injected here -->
                    </div>
                </div>

                <div id="sc-msg" style="margin-top: 15px; font-style: italic; color: #666; font-size: 12px; text-align: center;">Ready.</div>
            </div>
        `;
    }

    render(state) {
        const logEl = this.container.querySelector('#sc-log');
        const msgEl = this.container.querySelector('#sc-msg');

        if (!logEl) return;
        msgEl.textContent = state.msg;

        // Render Timing Log
        logEl.innerHTML = state.probes.map(p => {
            const width = p.hit ? '10px' : '100px';
            const color = p.hit ? '#4CAF50' : '#F44336'; // Green = Fast (Hit), Red = Slow (Miss)
            const text = p.hit ? 'FAST (1 cycle)' : 'SLOW (100 cycles)';

            return `
                <div style="display: flex; align-items: center; gap: 10px; font-size: 11px;">
                    <div style="width: 20px; color: #888;">Idx ${p.addr}:</div>
                    <div style="width: ${width}; height: 10px; background: ${color}; transition: width 0.2s;"></div>
                    <div style="color: #555;">${text}</div>
                </div>
            `;
        }).join('');
    }
}
