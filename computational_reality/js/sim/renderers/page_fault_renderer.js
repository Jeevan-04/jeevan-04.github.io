
export class PageFaultRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.addr-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const addr = parseInt(e.target.dataset.addr);
                this.callback({ type: 'ACCESS', addr });
            });
        });
        const rBtn = this.container.querySelector('[data-action="RESET"]');
        if (rBtn) rBtn.addEventListener('click', () => this.callback({ type: 'RESET' }));
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 32: The Page Boundary";

        // Create Address Buttons grouped by Page (Size 100)
        // Page 0: 0, 50, 99
        // Page 1: 100, 150, 199
        // Page 2: 200, 250, 299
        // Page 3: 300

        const makePage = (p) => `
            <div style="border: 1px dashed #999; padding: 5px; margin: 2px; display: inline-block;">
                <div style="font-size: 10px; color: #666; font-weight: bold;">Page ${p}</div>
                <button class="addr-btn" data-addr="${p * 100}">x${p}00</button>
                <button class="addr-btn" data-addr="${p * 100 + 50}">x${p}50</button>
            </div>
        `;

        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div style="padding: 15px; background: #fff; border: 1px solid #ddd;">
                
                <div style="margin-bottom: 5px; font-weight: bold; font-size: 12px;">1. Click an Address:</div>
                <div style="display: flex; flex-wrap: wrap; gap: 5px;">
                    ${makePage(0)} ${makePage(1)} ${makePage(2)} ${makePage(3)}
                    ${makePage(4)}
                </div>

                <div style="margin-top: 20px; display: flex; gap: 20px; align-items: top;">
                    
                    <!-- TLB View -->
                    <div style="flex: 1; border: 1px solid #ccc; padding: 5px;">
                        <div style="font-size: 11px; font-weight: bold;">TLB (Cache of Reality)</div>
                        <div id="pf-tlb" style="font-family: monospace; font-size: 11px; margin-top: 5px; min-height: 40px;"></div>
                    </div>

                    <!-- RAM View -->
                    <div style="flex: 1; border: 1px solid #ccc; padding: 5px;">
                         <div style="font-size: 11px; font-weight: bold;">Physical RAM (3 Frames)</div>
                         <div id="pf-ram" style="display: flex; gap: 5px; margin-top: 5px;"></div>
                    </div>
                </div>

                <div id="pf-msg" style="margin-top: 15px; font-style: italic; color: #666; font-weight: bold;">Ready.</div>
                
                <div id="pf-hist" style="margin-top: 10px; font-size: 11px; color: #888; font-family: monospace;"></div>
            </div>
        `;
    }

    render(state) {
        const tlbEl = this.container.querySelector('#pf-tlb');
        const ramEl = this.container.querySelector('#pf-ram');
        const msgEl = this.container.querySelector('#pf-msg');
        const histEl = this.container.querySelector('#pf-hist');

        if (!tlbEl) return;
        msgEl.textContent = state.msg;

        // Render TLB
        if (state.tlb.length === 0) tlbEl.innerHTML = "<span style='color:#ccc'>Empty</span>";
        else tlbEl.innerHTML = state.tlb.map(e => `[VPN ${e.vpn} -> Frame ${e.pfn}]`).join('<br>');

        // Render RAM
        ramEl.innerHTML = state.ram.map(vpn => {
            if (vpn === null) return `<div style="width: 30px; height: 30px; background: #eee; border: 1px solid #ddd;"></div>`;
            return `<div style="width: 30px; height: 30px; background: #C8E6C9; border: 1px solid #4CAF50; display: flex; align-items: center; justify-content: center; font-size: 10px;">P${vpn}</div>`;
        }).join('');

        // Render History
        histEl.innerHTML = state.history.map(h => {
            let color = '#000';
            if (h.result === 'TLB_HIT') color = 'green';
            if (h.result === 'FAULT') color = 'red';
            return `<span style="color:${color}">Addr ${h.addr} -> ${h.result}</span>`;
        }).join('<br>');
    }
}
