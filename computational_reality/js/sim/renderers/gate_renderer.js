
export class LogicRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.width = 600;
        this.height = 350;
        this.setupUI();

        this.canvas = this.container.querySelector('canvas');
        this.ctx = this.canvas.getContext('2d');

        // Theme
        this.colors = {
            wireOff: '#888',
            wireOn: '#00F',
            gate: '#FFF',
            gateBorder: '#000',
            text: '#000'
        };
    }

    bindInput(callback) {
        this.callback = callback;

        // Bind buttons
        this.container.querySelectorAll('[data-action]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                this.callback({ type: action });
            });
        });
    }

    setupUI() {
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">Lab 02: Half Adder (The Cost)</span>
                <div class="sim-controls">
                    <div class="control-group">
                        <button class="sim-btn" data-action="TOGGLE_A">Toggle A</button>
                        <span id="label-a" class="status-indicator">0</span>
                    </div>
                    <div class="control-group">
                        <button class="sim-btn" data-action="TOGGLE_B">Toggle B</button>
                        <span id="label-b" class="status-indicator">0</span>
                    </div>
                </div>
            </div>
            <div class="sim-canvas-container" style="position: relative; background: #F4F4F4; border-bottom: 1px solid #000;">
                <canvas width="${this.width}" height="${this.height}"></canvas>
            </div>
            <div class="sim-metrics">
                <span class="metric">Transistors: <span id="metric-transistors">0</span></span> | 
                <span class="metric">Gate Delay: <span id="metric-delay">0</span>ps</span> |
                <span class="metric">Energy: <span id="metric-power">0</span> fJ</span>
            </div>
        `;
    }

    render(state) {
        // Update DOM Indicators
        this.container.querySelector('#label-a').textContent = state.a;
        this.container.querySelector('#label-b').textContent = state.b;

        this.container.querySelector('#metric-transistors').textContent = state.metrics.transistors;
        this.container.querySelector('#metric-delay').textContent = state.metrics.delay;
        this.container.querySelector('#metric-power').textContent = state.metrics.power;

        // Render Schematic on Canvas
        this.ctx.clearRect(0, 0, this.width, this.height);

        const { a, b, sum, carry } = state;

        // Schematic Layout
        // A ----+-----> [ XOR ] -----> SUM
        //       |
        //       +-----> [ AND ] -----> CARRY
        // B ----+-----> [ XOR ]
        //       |
        //       +-----> [ AND ]

        const Ax = 60, Ay = 80;
        const Bx = 60, By = 220;

        const GateX = 250;
        const XorY = 80;
        const AndY = 220;

        const OutX = 500;

        // --- DRAW WIRES ---
        this.ctx.lineWidth = 3;

        // Wire A
        this.drawWire(Ax, Ay, GateX, XorY, a); // To XOR
        this.drawWire(Ax, Ay, GateX, AndY, a); // To AND (Branch)

        // Wire B
        this.drawWire(Bx, By, GateX, XorY + 20, b); // To XOR (offset input)
        this.drawWire(Bx, By, GateX, AndY + 20, b); // To AND (offset input)

        // Wire Sum (Output of XOR)
        this.drawWire(GateX + 60, XorY + 10, OutX, XorY + 10, sum);

        // Wire Carry (Output of AND)
        this.drawWire(GateX + 60, AndY + 10, OutX, AndY + 10, carry);


        // --- DRAW GATES ---
        this.drawGate("XOR", GateX, XorY, sum);
        this.drawGate("AND", GateX, AndY, carry);


        // --- DRAW TERMINALS ---
        this.drawTerminal(Ax, Ay, "A", a);
        this.drawTerminal(Bx, By, "B", b);
        this.drawTerminal(OutX, XorY + 10, "SUM", sum, true);
        this.drawTerminal(OutX, AndY + 10, "CARRY", carry, true);
    }

    drawWire(x1, y1, x2, y2, active) {
        this.ctx.beginPath();
        this.ctx.strokeStyle = active ? this.colors.wireOn : this.colors.wireOff;

        // Simple distinct routing:
        if (Math.abs(y1 - y2) > 10) {
            const midX = x1 + (x2 - x1) * 0.4;
            this.ctx.moveTo(x1, y1);
            this.ctx.lineTo(midX, y1);
            this.ctx.lineTo(midX, y2);
            this.ctx.lineTo(x2, y2);
        } else {
            this.ctx.moveTo(x1, y1);
            this.ctx.lineTo(x2, y2);
        }
        this.ctx.stroke();
    }

    drawGate(type, x, y, active) {
        this.ctx.fillStyle = this.colors.gate;
        this.ctx.strokeStyle = this.colors.gateBorder;
        this.ctx.lineWidth = 2;

        const w = 60;
        const h = 40;

        this.ctx.beginPath();
        if (type === "AND") {
            // D-shape
            this.ctx.moveTo(x, y - h / 2);
            this.ctx.lineTo(x + w / 2, y - h / 2);
            this.ctx.arc(x + w / 2, y, h / 2, -Math.PI / 2, Math.PI / 2);
            this.ctx.lineTo(x, y + h / 2);
            this.ctx.lineTo(x, y - h / 2); // Close back
        } else if (type === "XOR") {
            // Box with "XOR" text for simplicity in this version, 
            // or we can try to draw the shield.
            // Let's stick to box to ensure it looks clean.
            this.ctx.rect(x, y - h / 2, w, h);
        }
        this.ctx.fill();
        this.ctx.stroke();

        // Label
        this.ctx.fillStyle = this.colors.text;
        this.ctx.font = "bold 14px Courier New";
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = "middle";
        this.ctx.fillText(type, x + w / 2, y);
    }

    drawTerminal(x, y, label, value, isOutput = false) {
        const radius = 12;
        this.ctx.beginPath();
        this.ctx.arc(x, y, radius, 0, Math.PI * 2);
        this.ctx.fillStyle = value ? '#AAF' : '#DDD';
        this.ctx.fill();
        this.ctx.stroke();

        this.ctx.fillStyle = "#000";
        this.ctx.font = "12px Courier New";
        this.ctx.textAlign = "center";
        this.ctx.textBaseline = "middle";
        this.ctx.fillText(value, x, y);

        // Exterior Label
        this.ctx.fillStyle = "#333";
        this.ctx.fillText(label, x, y - 20);
    }
}
