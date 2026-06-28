
export class PointerRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;

        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;

                if (action === 'FETCH_DIRECT') {
                    this.runDirectAnim();
                    this.callback({ type: 'FETCH_DIRECT' });
                } else if (action === 'FETCH_INDIRECT') {
                    this.runIndirectAnim();
                    this.callback({ type: 'FETCH_INDIRECT' });
                }
            });
        });
    }

    setupUI() {
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">Lab 07: The Pointer Chase</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="FETCH_DIRECT">Direct Access (Value)</button>
                    <button class="sim-btn" data-action="FETCH_INDIRECT">Indirect Access (Pointer)</button>
                </div>
            </div>
            
            <div class="chase-container">
                <!-- CPU -->
                <div class="component cpu">
                    <div class="label">CPU</div>
                    <div class="reg" id="cpu-reg">?</div>
                </div>
                
                <!-- Bus -->
                <div class="bus-lane"></div>
                
                <!-- RAM 1 -->
                <div class="component ram" style="left: 200px;">
                    <div class="label">RAM (0x10)</div>
                    <div class="cell" id="ram-ptr">0x42</div>
                    <div class="sublabel">Pointer</div>
                </div>
                
                <!-- RAM 2 -->
                <div class="component ram" style="left: 400px;">
                    <div class="label">RAM (0x42)</div>
                    <div class="cell" id="ram-val">99</div>
                    <div class="sublabel">Value</div>
                </div>
                
                <!-- Travellers -->
                <div id="traveller" class="particle"></div>
            </div>
            
            <div class="sim-metrics">
                Cost: <span id="cost-display">0 Cycles</span>
                <span id="status-msg" style="margin-left: 20px; color: #666;"></span>
            </div>
            
            <style>
                .chase-container {
                    position: relative; height: 150px; background: #FFF; border-bottom: 1px solid #CCC; overflow: hidden;
                }
                .component {
                    position: absolute; top: 30px; width: 80px; height: 80px; border: 2px solid #000; border-radius: 4px;
                    display: flex; flex-direction: column; align-items: center; justify-content: center; background: #EEE;
                }
                .cpu { left: 20px; background: #EFE; }
                .ram { background: #EEF; }
                .label { font-weight: bold; font-size: 12px; margin-bottom: 5px; }
                .sublabel { font-size: 10px; color: #555; margin-top: 5px; }
                .reg, .cell {
                    width: 50px; height: 30px; background: #FFF; border: 1px solid #888;
                    display: flex; align-items: center; justify-content: center; font-family: monospace;
                }
                .particle {
                    position: absolute; top: 55px; width: 15px; height: 15px; background: red; border-radius: 50%;
                    display: none; transition: left 1s linear;
                }
            </style>
        `;
    }

    render(state) {
        // We handle animation largely via the bindInput triggers for smoothness, 
        // asking the model just to record the "Logical" completion.
        // But updating the text is fine here.
        if (state.op === 'DIRECT') {
            // this.container.querySelector('#cost-display').textContent = "1 Cycle";
        }
    }

    runDirectAnim() {
        const p = this.container.querySelector('#traveller');
        const cpuReg = this.container.querySelector('#cpu-reg');
        const cost = this.container.querySelector('#cost-display');
        const msg = this.container.querySelector('#status-msg');

        cpuReg.textContent = "?";
        p.style.display = 'block';
        p.style.transition = 'none';
        p.style.left = '20px'; // CPU

        msg.textContent = "Fetching Value directly...";

        // Instant
        setTimeout(() => {
            cpuReg.textContent = "99";
            p.style.display = 'none';
            cost.textContent = "1 Cycle (Register)";
            msg.textContent = "Done.";
        }, 200);
    }

    runIndirectAnim() {
        const p = this.container.querySelector('#traveller');
        const cpuReg = this.container.querySelector('#cpu-reg');
        const cost = this.container.querySelector('#cost-display');
        const msg = this.container.querySelector('#status-msg');

        cpuReg.textContent = "?";
        cost.textContent = "...";

        // Phase 1: CPU to RAM 1 (Pointer)
        p.style.display = 'block';
        p.style.transition = 'none';
        p.style.left = '60px'; // CPU Edge

        msg.textContent = "1. Fetching Pointer from RAM...";

        // Trigger Move
        requestAnimationFrame(() => {
            p.style.transition = 'left 1s ease-in-out';
            p.style.left = '200px'; // RAM 1
        });

        setTimeout(() => {
            // Arrived at RAM 1
            msg.textContent = "2. Reading Address (0x42)...";
            p.style.backgroundColor = 'blue';

            setTimeout(() => {
                // Phase 2: RAM 1 to RAM 2 (Value)
                msg.textContent = "3. Jumping to Destination...";
                p.style.left = '400px'; // RAM 2

                setTimeout(() => {
                    // Arrived at RAM 2
                    msg.textContent = "4. Fetching Value (99)...";
                    p.style.backgroundColor = 'green';
                    p.style.left = '60px'; // Back to CPU

                    setTimeout(() => {
                        cpuReg.textContent = "99";
                        p.style.display = 'none';
                        p.style.backgroundColor = 'red';
                        cost.textContent = "200+ Cycles (Cache Miss!)";
                        msg.textContent = "Done. That took forever.";
                    }, 1000);

                }, 1000);

            }, 500);

        }, 1000);
    }
}
