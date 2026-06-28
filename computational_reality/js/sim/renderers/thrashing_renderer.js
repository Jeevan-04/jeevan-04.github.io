
export class ThrashingRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
        this.timer = setInterval(() => this.tick(), 100);
    }

    // Auto-tick to drive IO animation when busy
    tick() {
        if (this.callback) this.callback({ type: 'YIELD' });
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.thrash-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const vPage = parseInt(e.target.dataset.id);
                this.callback({ type: 'ACCESS', vPage });
            });
        });
        const rBtn = this.container.querySelector('[data-action="RESET"]');
        if (rBtn) rBtn.addEventListener('click', () => this.callback({ type: 'RESET' }));
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 33: Thrashing";
        let btns = '';
        for (let i = 1; i <= 6; i++) {
            btns += `<button class="thrash-btn" data-id="${i}" style="padding: 5px 10px;">Page ${i}</button>`;
        }

        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div style="padding: 20px; background: #fff; border: 1px solid #ddd; text-align: center;">
                
                <!-- Controls -->
                <div style="margin-bottom: 20px;">
                    <div class="box-label">Access Virtual Page (Working Set > RAM)</div>
                    <div id="thrash-controls" style="display: flex; gap: 5px; justify-content: center; flex-wrap: wrap;">
                        ${btns}
                    </div>
                </div>

                <!-- RAM -->
                <div style="margin-bottom: 10px; font-weight: bold;">RAM (Capacity: 3)</div>
                <div id="thrash-ram" style="display: flex; justify-content: center; gap: 10px; margin-bottom: 20px;"></div>

                <!-- IO Bus Animation -->
                <div id="thrash-bus" style="
                    height: 10px; background: #eee; margin: 10px 40px; border-radius: 5px;
                    transition: background 0.2s;
                "></div>

                <!-- Disk -->
                <div style="
                    width: 100px; height: 60px; background: #333; color: #fff; margin: 0 auto;
                    border-radius: 4px; display: flex; flex-direction: column; align-items: center; justify-content: center;
                ">
                    <div style="font-size: 10px;">DISK DRIVE</div>
                    <div id="thrash-led" style="
                        width: 10px; height: 10px; background: #555; border-radius: 50%; margin-top: 5px;
                    "></div>
                </div>

                <div id="thrash-msg" style="margin-top: 15px; font-style: italic; color: #666; height: 20px;">Ready.</div>
            </div>
        `;
    }

    render(state) {
        const ramEl = this.container.querySelector('#thrash-ram');
        const busEl = this.container.querySelector('#thrash-bus');
        const ledEl = this.container.querySelector('#thrash-led');
        const msgEl = this.container.querySelector('#thrash-msg');
        const controls = this.container.querySelector('#thrash-controls');

        if (!ramEl) return;
        msgEl.textContent = state.msg;

        // Render RAM
        ramEl.innerHTML = state.ram.map(slot => {
            if (slot === null) return `<div style="width: 40px; height: 40px; border: 1px dashed #ccc; background: #f9f9f9;"></div>`;
            return `<div style="
                width: 40px; height: 40px; border: 1px solid #4CAF50; background: #C8E6C9;
                display: flex; align-items: center; justify-content: center; font-weight: bold;
            ">${slot.vPage}</div>`;
        }).join('');

        // Visual State
        if (state.status === 'IDLE') {
            busEl.style.background = '#eee';
            ledEl.style.background = '#555';
            controls.style.opacity = '1';
            controls.style.pointerEvents = 'auto'; // Enable
        } else {
            // Busy
            controls.style.opacity = '0.5';
            controls.style.pointerEvents = 'none'; // Disable input during swap

            if (state.status === 'WRITING') {
                busEl.style.background = `repeating-linear-gradient(90deg, #FFCDD2, #F44336 50%, #FFCDD2 100%)`; // Red flow
                ledEl.style.background = '#ff0000'; // Red LED
                ledEl.style.boxShadow = '0 0 5px #ff0000';
            } else if (state.status === 'READING') {
                busEl.style.background = `repeating-linear-gradient(90deg, #C8E6C9, #4CAF50 50%, #C8E6C9 100%)`; // Green flow
                ledEl.style.background = '#00ff00'; // Green LED
                ledEl.style.boxShadow = '0 0 5px #00ff00';
            }
        }
    }
}
