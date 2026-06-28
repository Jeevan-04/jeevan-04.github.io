
export class ICacheRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelector('[data-action="LINEAR"]').addEventListener('click', () => {
            this.callback({ type: 'STEP_LINEAR' });
        });
        this.container.querySelector('[data-action="JUMP"]').addEventListener('click', () => {
            this.callback({ type: 'STEP_JUMP' });
        });
        this.container.querySelector('[data-action="RESET"]').addEventListener('click', () => {
            this.callback({ type: 'RESET' });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 34: The Fetch";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div style="padding: 15px; background: #fff; border: 1px solid #ddd;">
                
                <div style="display: flex; gap: 20px; margin-bottom: 20px;">
                    <!-- Controls -->
                    <div style="flex: 1; display: flex; flex-direction: column; gap: 10px;">
                        <button class="sim-btn" data-action="LINEAR" style="width: 100%; text-align: left;">
                            Step: <code>i++</code> (Linear)
                            <div style="font-size: 10px; color: #666;">Predictable. Prefetch friendly.</div>
                        </button>
                        <button class="sim-btn" data-action="JUMP" style="width: 100%; text-align: left;">
                            Step: <code>call foo()</code> (Jump)
                            <div style="font-size: 10px; color: #666;">Unpredictable. Cold Code.</div>
                        </button>
                    </div>

                    <!-- Metrics -->
                    <div style="flex: 1; border: 1px solid #eee; padding: 10px; background: #f9f9f9;">
                         <div class="box-label">Performance</div>
                         <div style="font-size: 24px; font-weight: bold;" id="ic-ipc">0.00</div>
                         <div style="font-size: 10px; color: #666;">IPC (Instr / Cycle)</div>
                         <div style="margin-top: 10px; font-size: 12px;">Miss Rate: <span id="ic-miss">0%</span></div>
                    </div>
                </div>

                <!-- Visualization -->
                <div style="display: flex; gap: 20px; align-items: center;">
                    
                    <!-- Main Memory (Abstract) -->
                    <div style="flex: 2; border: 1px solid #ccc; height: 60px; position: relative; overflow: hidden; background: #eee;">
                        <div style="position: absolute; top: 2px; left: 5px; font-size: 10px; color: #888;">CODE MEMORY</div>
                        <div id="ic-pc-viz" style="
                            position: absolute; bottom: 10px; left: 10px; 
                            width: 20px; height: 20px; background: #2196F3; border-radius: 50%;
                            transition: left 0.2s; box-shadow: 0 0 5px #2196F3;
                        "></div>
                        <div id="ic-blocks" style="display: flex; position: absolute; bottom: 0; width: 100%; border-top: 1px dotted #999;">
                             <!-- Blocks visual -->
                        </div>
                    </div>

                    <!-- I-Cache -->
                    <div style="flex: 1; border: 4px solid #333; height: 60px; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #fff;">
                        <div style="font-size: 10px; font-weight: bold;">I-CACHE</div>
                        <div id="ic-content" style="font-family: monospace; font-size: 10px; color: #4CAF50;">[EMPTY]</div>
                    </div>

                </div>

                <div id="ic-msg" style="margin-top: 15px; font-style: italic; color: #666; font-weight: bold; min-height: 20px;">Ready.</div>
            </div>
        `;
    }

    render(state) {
        const msgEl = this.container.querySelector('#ic-msg');
        const ipcEl = this.container.querySelector('#ic-ipc');
        const missEl = this.container.querySelector('#ic-miss');
        const cacheEl = this.container.querySelector('#ic-content');
        const pcEl = this.container.querySelector('#ic-pc-viz');

        if (!msgEl) return;
        msgEl.textContent = state.msg;
        ipcEl.textContent = state.stats.ipc;
        missEl.textContent = state.stats.missRate;

        // Render Cache Content
        if (state.cache.length > 0) {
            cacheEl.innerHTML = state.cache.map(tag => `[B${tag}]`).join(' ');
        } else {
            cacheEl.textContent = "[EMPTY]";
        }

        // Render PC Position (Abstract visual)
        // We just toggle "left" to show movement vs jump
        // Since PC can be random large numbers, we can't map 1:1.
        // We act "Linear" if delta is small, "Jump" if delta is large.
        // Actually, let's just flash the color.

        const lastLog = state.logs[0];
        if (lastLog) {
            if (lastLog.result === 'MISS') {
                pcEl.style.backgroundColor = '#F44336';
                pcEl.style.boxShadow = '0 0 10px #F44336';
                msgEl.style.color = 'red';
            } else {
                pcEl.style.backgroundColor = '#4CAF50';
                pcEl.style.boxShadow = '0 0 5px #4CAF50';
                msgEl.style.color = 'green';
            }
        }
    }
}
