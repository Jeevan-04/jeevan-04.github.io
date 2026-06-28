
export class RippleRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.width = 700;
        this.height = 400;
        this.setupUI();

        this.canvas = this.container.querySelector('canvas');
        this.ctx = this.canvas.getContext('2d');

        // Colors
        this.colors = {
            wireOff: '#CCC',
            wireOn: '#00F',
            carrywire: '#F00',
            block: '#FFF',
            text: '#000',
            ledOn: '#0F0',
            ledOff: '#333'
        };
    }

    bindInput(callback) {
        this.callback = callback;

        // Bind Bit Toggles
        this.container.querySelectorAll('.bit-toggle').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bit = parseInt(e.target.dataset.bit);
                const role = e.target.dataset.role; // 'A' or 'B'
                this.callback({
                    type: role === 'A' ? 'TOGGLE_A_BIT' : 'TOGGLE_B_BIT',
                    bit: bit
                });
            });
        });

        // Presets
        this.container.querySelectorAll('[data-preset]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const preset = e.target.dataset.preset;
                if (preset === 'overflow') {
                    this.callback({ type: 'SET_A', value: 15 });
                    this.callback({ type: 'SET_B', value: 1 });
                }
                if (preset === 'reset') {
                    this.callback({ type: 'SET_A', value: 0 });
                    this.callback({ type: 'SET_B', value: 0 });
                }
            });
        });
    }

    setupUI() {
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">Lab 03: The Ripple (4-Bit Adder)</span>
                <div class="sim-controls">
                     <button class="sim-btn" data-preset="overflow">Trigger Overflow (15+1)</button>
                     <button class="sim-btn" data-preset="reset">Reset</button>
                </div>
            </div>
            
            <!-- Bit Controls (Visualized above schematic) -->
            <div style="display: flex; justify-content: center; margin-bottom: 10px; font-family: monospace;">
                 <div style="margin-right: 20px; text-align: right;">
                    <div>Input A: <span id="val-a">0</span></div>
                    <div class="bit-row" id="bits-a">
                        <!-- Reverse order for visualization MSB..LSB -->
                        <button class="bit-toggle" data-role="A" data-bit="3">0</button>
                        <button class="bit-toggle" data-role="A" data-bit="2">0</button>
                        <button class="bit-toggle" data-role="A" data-bit="1">0</button>
                        <button class="bit-toggle" data-role="A" data-bit="0">0</button>
                    </div>
                 </div>
                 <div style="text-align: right;">
                    <div>Input B: <span id="val-b">0</span></div>
                    <div class="bit-row" id="bits-b">
                        <button class="bit-toggle" data-role="B" data-bit="3">0</button>
                        <button class="bit-toggle" data-role="B" data-bit="2">0</button>
                        <button class="bit-toggle" data-role="B" data-bit="1">0</button>
                        <button class="bit-toggle" data-role="B" data-bit="0">0</button>
                    </div>
                 </div>
            </div>

            <div class="sim-canvas-container" style="background: #F4F4F4; border-bottom: 1px solid #000; overflow-x: auto;">
                <canvas width="${this.width}" height="${this.height}"></canvas>
            </div>
            
            <div class="sim-metrics">
                <span class="metric">Result: <span id="val-sum">0</span></span> | 
                <span class="metric">Overflow: <span id="val-overflow" style="font-weight:bold; color:#CCC;">NO</span></span>
            </div>
        `;
    }

    render(state) {
        // Update DOM
        this.container.querySelector('#val-a').textContent = state.inputA + ` (0x${state.inputA.toString(16).toUpperCase()})`;
        this.container.querySelector('#val-b').textContent = state.inputB + ` (0x${state.inputB.toString(16).toUpperCase()})`;

        this.container.querySelector('#val-sum').textContent = state.sum + ` (0x${state.sum.toString(16).toUpperCase()})`;

        const ovfEl = this.container.querySelector('#val-overflow');
        if (state.carryOut) {
            ovfEl.textContent = "YES (CLIFF!)";
            ovfEl.style.color = "red";
        } else {
            ovfEl.textContent = "NO";
            ovfEl.style.color = "#CCC";
        }

        // Update Buttons state
        this.updateBitButtons('A', state.bitsA);
        this.updateBitButtons('B', state.bitsB);


        // --- CANVAS RENDER ---
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Draw 4 Full Adder Blocks [3] [2] [1] [0]
        // Lay them out right-to-left roughly

        const startX = 550;
        const gap = 140;
        const blockW = 80;
        const blockH = 100;
        const blockY = 150;

        for (let i = 0; i < 4; i++) {
            const x = startX - (i * gap);

            // Draw Block
            this.ctx.fillStyle = "#FFF";
            this.ctx.strokeStyle = "#000";
            this.ctx.lineWidth = 2;
            this.ctx.fillRect(x, blockY, blockW, blockH);
            this.ctx.strokeRect(x, blockY, blockW, blockH);

            this.ctx.fillStyle = "#000";
            this.ctx.font = "bold 14px Courier New";
            this.ctx.textAlign = "center";
            this.ctx.fillText("FA " + i, x + blockW / 2, blockY + blockH / 2);

            // Draw Inputs (A and B coming from top)
            const inputAy = blockY - 40;
            const inputBy = blockY - 20;

            // Wire A
            this.drawWire(x + 20, inputAy, x + 20, blockY, state.bitsA[i]);
            this.ctx.fillText("A", x + 20, inputAy - 10);

            // Wire B
            this.drawWire(x + 60, inputBy, x + 60, blockY, state.bitsB[i]);
            this.ctx.fillText("B", x + 60, inputBy - 10);

            // Draw Output (Sum going down)
            this.drawWire(x + blockW / 2, blockY + blockH, x + blockW / 2, blockY + blockH + 40, state.bitsSum[i]);

            // Draw LED for Sum
            this.drawLED(x + blockW / 2, blockY + blockH + 50, state.bitsSum[i]);
            this.ctx.fillStyle = "#000";
            this.ctx.fillText(state.bitsSum[i], x + blockW / 2, blockY + blockH + 75);


            // Draw Carry Chain
            // Carry In (from right)
            if (i === 0) {
                // Cin for bit 0 is 0
                this.drawWire(x + blockW + 30, blockY + blockH / 2, x + blockW, blockY + blockH / 2, 0); // Grounded
            } else {
                // Connect from previous stage
                // Previous stage loc:
                const prevX = startX - ((i - 1) * gap);

                // Wire from Prev Left to Curr Right
                // Color depends on carry state of previous bit
                const carryActive = state.carries[i - 1];
                this.drawWire(prevX, blockY + blockH / 2, x + blockW, blockY + blockH / 2, carryActive, true);
            }
        }

        // Final Carry Out (MSB)
        const msbX = startX - (3 * gap);
        this.ctx.fillText("COUT", msbX - 40, blockY + blockH / 2 - 10);
        this.drawWire(msbX, blockY + blockH / 2, msbX - 50, blockY + blockH / 2, state.carryOut, true);
        this.drawLED(msbX - 60, blockY + blockH / 2, state.carryOut, true);
    }

    drawWire(x1, y1, x2, y2, active, isCarry = false) {
        this.ctx.beginPath();
        this.ctx.strokeStyle = active ?
            (isCarry ? this.colors.carrywire : this.colors.wireOn) :
            this.colors.wireOff;
        this.ctx.lineWidth = isCarry ? 4 : 3;
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.stroke();
    }

    drawLED(x, y, on, isRed = false) {
        this.ctx.beginPath();
        this.ctx.arc(x, y, 8, 0, Math.PI * 2);
        this.ctx.fillStyle = on ? (isRed ? '#F00' : '#0F0') : '#333';
        this.ctx.fill();
        this.ctx.stroke();
    }

    updateBitButtons(role, bits) {
        bits.forEach((bitVal, i) => {
            const btn = this.container.querySelector(`.bit-toggle[data-role="${role}"][data-bit="${i}"]`);
            if (btn) {
                btn.textContent = bitVal;
                btn.style.background = bitVal ? '#AAF' : '#DDD';
            }
        });
    }
}
