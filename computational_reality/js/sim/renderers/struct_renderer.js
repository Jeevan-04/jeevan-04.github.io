
export class StructRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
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
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">Lab 09: The Struct Packer</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="LAYOUT_BAD">Bad Layout (char, int, char)</button>
                    <button class="sim-btn" data-action="LAYOUT_GOOD">Good Layout (int, char, char)</button>
                </div>
            </div>
            
            <div class="struct-view" style="padding: 20px; background: #EEE; min-height: 100px; display: flex; align-items: center; justify-content: center;">
                <div id="memory-row" style="display: flex; border: 2px solid #333; background: #FFF;">
                    <!-- Blocks injected here -->
                </div>
            </div>
            
            <div class="sim-metrics">
                Total Size: <span id="total-size" style="font-weight:bold;">0</span> Bytes
                <span id="efficiency-msg" style="margin-left: 20px;"></span>
            </div>
            
            <style>
                .mem-block {
                    height: 50px; border-right: 1px solid #CCC; display: flex; align-items: center; justify-content: center; font-size: 12px; font-family: monospace;
                    transition: all 0.5s ease;
                }
                .mem-block:last-child { border-right: none; }
                .pad-block {
                    background: repeating-linear-gradient(
                      45deg,
                      #DDD,
                      #DDD 5px,
                      #CCC 5px,
                      #CCC 10px
                    );
                    color: #888;
                }
            </style>
        `;
    }

    render(state) {
        const row = this.container.querySelector('#memory-row');
        const sizeDisp = this.container.querySelector('#total-size');
        const msg = this.container.querySelector('#efficiency-msg');

        let html = '';

        state.layout.forEach(item => {
            if (item.type === 'FIELD') {
                const f = item.field;
                const width = f.size * 40; // 40px per byte
                html += `<div class="mem-block" style="width: ${width}px; background: ${f.color};">
                    ${f.id} (${f.type})
                </div>`;
            } else {
                // Padding
                const width = item.size * 40;
                html += `<div class="mem-block pad-block" style="width: ${width}px;">
                    PAD
                 </div>`;
            }
        });

        row.innerHTML = html;
        sizeDisp.textContent = state.totalSize;

        if (state.totalSize > 8) {
            msg.textContent = "wasting memory! Look at all that padding.";
            msg.style.color = "red";
        } else {
            msg.textContent = "Optimal! No padding gaps.";
            msg.style.color = "green";
        }
    }
}
