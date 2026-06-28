
export class EntropyRenderer {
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
        const title = this.container.dataset.title || "Lab 30: Entropy";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="STEP_USER">Run Code</button>
                    <button class="sim-btn" data-action="INTERRUPT" style="background:#fee; border-color:#f88; color:#c00;">Forced Switch</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div style="padding: 15px; font-family: monospace; border: 1px solid #ddd; background: #fff;">
                
                <!-- Cache View -->
                <div style="margin-bottom: 5px; font-weight: bold; font-size: 11px;">SHARED CACHE (L1):</div>
                <div id="ent-cache" style="
                    display: flex; gap: 2px; height: 30px; margin-bottom: 20px;
                    background: #eee; padding: 4px; border-radius: 4px;
                ">
                    <!-- Blocks injected here -->
                </div>

                <!-- Timeline View -->
                <div style="margin-bottom: 5px; font-weight: bold; font-size: 11px;">PERFORMANCE TIMELINE (Latency):</div>
                <div style="
                    height: 100px; background: #f9f9f9; border: 1px solid #ccc;
                    position: relative; overflow: hidden; display: flex; align-items: flex-end;
                ">
                    <div id="ent-timeline" style="
                        display: flex; align-items: flex-end; gap: 2px; padding: 0 10px; width: 100%; justify-content: flex-end;
                    ">
                        <!-- Bars injected here -->
                    </div>
                </div>
                
                <div id="ent-msg" style="margin-top: 10px; text-align: center; color: #666; font-style: italic; min-height: 20px;">Ready.</div>
                
                 <div style="margin-top: 15px; font-size: 11px; color: #888;">
                    * <strong>Green:</strong> Warm Cache (Fast).
                    <br>
                    * <strong>Red:</strong> OS Interrupt (Paused).
                    <br>
                    * <strong>Orange:</strong> Cold Cache (Slow Rewarming).
                </div>
            </div>
        `;
    }

    render(state) {
        const cacheEl = this.container.querySelector('#ent-cache');
        const timeEl = this.container.querySelector('#ent-timeline');
        const msgEl = this.container.querySelector('#ent-msg');

        if (!cacheEl) return;
        msgEl.textContent = state.msg;

        // Render Cache
        let cacheHtml = '';
        state.cache.forEach(item => {
            const isUser = item.startsWith('U');
            const color = isUser ? '#2196F3' : '#F44336';
            const bg = isUser ? '#BBDEFB' : '#FFCDD2';
            cacheHtml += `<div style="
                flex: 1; background: ${bg}; border: 1px solid ${color};
                font-size: 10px; display: flex; align-items: center; justify-content: center; color: ${color};
            ">${item}</div>`;
        });
        // Fill empty
        for (let i = state.cache.length; i < 10; i++) {
            cacheHtml += `<div style="flex: 1; background: #eee; border: 1px dashed #ccc;"></div>`;
        }
        cacheEl.innerHTML = cacheHtml;

        // Render Timeline
        // History: { phase, cost }
        // Height scale: 100px max. Max cost ~60. 
        let timeHtml = '';
        state.history.forEach(h => {
            let color = '#ccc';
            let height = Math.min(100, h.cost * 1.5); // Check scale

            if (h.phase === 'USER') {
                color = '#4CAF50'; // Green
                height = 10; // Force low visual for fast
            } else if (h.phase === 'WARMING') {
                color = '#FF9800'; // Orange
                height = 60;
            } else if (h.phase === 'OS') {
                color = '#F44336'; // Red
                height = 40;
            }

            timeHtml += `<div style="
                width: 10px; height: ${height}%; background: ${color};
                min-height: 2px;
            " title="${h.phase}: ${h.cost} cycles"></div>`;
        });
        timeEl.innerHTML = timeHtml;
    }
}
