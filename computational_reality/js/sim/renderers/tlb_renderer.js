/*
 * TLB_RENDERER.JS
 * Visualization:
 * - The TLB (Small Box).
 * - The Page Table (Big List in RAM - Conceptual).
 * - Visualizes the lookup process.
 */

export class TlbRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.model = null;
        this.initializeDOM();
    }

    initializeDOM() {
        this.container.innerHTML = `
            <div class="tlb-sim">
                <div class="sim-header"><span class="sim-title">Lab 13: The Lookup</span></div>
                <div class="tlb-controls">
                    <button class="btn btn-primary" id="btn-seq-page">Access Next Page (Sequential)</button>
                    <button class="btn btn-danger" id="btn-rand-page">Access Random Page</button>
                    <button class="btn btn-secondary" id="btn-reset-tlb">Reset</button>
                </div>
                
                <div class="tlb-visual">
                    <div class="tlb-box">
                        <h3>TLB (Fast Cache)</h3>
                        <div class="tlb-entries" id="tlb-entries">
                            <!-- JS Injected -->
                        </div>
                    </div>
                </div>

                <div class="tlb-status" id="tlb-status-text">
                    Waiting for request...
                </div>

                <div class="metrics-display">
                    <div class="metric">
                        <span class="label">TLB Hits:</span>
                        <span class="value" id="tlb-hits" style="color: #00FF00">0</span>
                    </div>
                    <div class="metric">
                        <span class="label">TLB Misses (Walks):</span>
                        <span class="value" id="tlb-misses" style="color: #FF0055">0</span>
                    </div>
                </div>
            </div>
        `;

        // Bind events
        this.container.querySelector('#btn-seq-page').onclick = () => {
            // We need tracked state for sequential button? 
            // Or just tell Sim to increment. 
            // Let's pass 'SEQ' and let engine/model handle state tracking if needed.
            // Or just simple: pass explicit ID? 
            // Let's rely on Engine passing 'ACCESS_VR' with an ID.
            // Actually, simplest is SimController logic? No, keep logic in Model or Engine mapping.
            // Let's use the 'SEQ' pattern in engine.
            window.sim.input(this.container.id, { type: 'ACCESS_SEQ' });
        };
        this.container.querySelector('#btn-rand-page').onclick = () => {
            window.sim.input(this.container.id, { type: 'ACCESS_RAND' });
        };
        this.container.querySelector('#btn-reset-tlb').onclick = () => {
            window.sim.input(this.container.id, { type: 'RESET' });
        };
    }

    bindInput(callback) {
        this.inputCallback = callback;

        const bindBtn = (id, payload) => {
            const btn = this.container.querySelector(id);
            if (btn) {
                const newBtn = btn.cloneNode(true);
                btn.parentNode.replaceChild(newBtn, btn);
                newBtn.addEventListener('click', () => {
                    if (this.inputCallback) this.inputCallback(payload);
                });
            }
        };

        bindBtn('#btn-seq-page', { type: 'ACCESS_SEQ' });
        bindBtn('#btn-rand-page', { type: 'ACCESS_RAND' });
        bindBtn('#btn-reset-tlb', { type: 'RESET' });
    }

    render(model) {
        // Render TLB Entries
        const list = this.container.querySelector('#tlb-entries');
        list.innerHTML = '';

        // Render empty slots if needed to show capacity? 
        // Or just render what is there.
        for (let i = 0; i < 4; i++) {
            const entry = model.tlb[i];
            const div = document.createElement('div');
            div.className = 'tlb-entry';
            if (entry) {
                div.innerHTML = `<span class="vpn">VPN: ${entry.vpn}</span> &rarr; <span class="ppn">PPN: ${entry.ppn}</span>`;
                div.classList.add('occupied');
            } else {
                div.innerHTML = '<span class="empty">Empty</span>';
            }
            list.appendChild(div);
        }

        // Status Text
        const status = this.container.querySelector('#tlb-status-text');
        status.innerText = model.lastAction || "Ready.";
        if (model.lastAction && model.lastAction.includes('MISS')) {
            status.style.color = '#FF5555';
            status.style.borderColor = '#FF5555';
        } else {
            status.style.color = '#00FF00';
            status.style.borderColor = '#00FF00';
        }

        // Metrics
        this.container.querySelector('#tlb-hits').innerText = model.stats.hits;
        this.container.querySelector('#tlb-misses').innerText = model.stats.misses;
    }
}
