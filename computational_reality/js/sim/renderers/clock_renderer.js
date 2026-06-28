
export class ClockRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.width = 600;
        this.height = 300;
        this.setupUI();

        this.canvas = this.container.querySelector('canvas');
        this.ctx = this.canvas.getContext('2d');

        this.colors = {
            low: '#CCC',
            high: '#00F',
            clock: '#F00',
            bg: '#F9F9F9'
        };
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                this.callback({ type: action });
            });
        });
    }

    setupUI() {
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">Lab 04: The Latch</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="TOGGLE_D">Toggle Data (D)</button>
                    <button class="sim-btn" data-action="TOGGLE_CLOCK" style="border: 1px solid red; color: red;">Toggle Clock</button>
                </div>
            </div>
            
            <div class="sim-canvas-container" style="background: #FFF; border-bottom: 1px solid #000;">
                <canvas width="${this.width}" height="${this.height}"></canvas>
            </div>
            <div class="sim-metrics">
                Status: <span id="status-text">Waiting for Clock Edge...</span>
            </div>
        `;
    }

    render(state) {
        this.ctx.clearRect(0, 0, this.width, this.height);

        // Layout:
        // Left: Schematic (DFF Box)
        // Right: Oscilloscope trace

        // --- 1. SCHEMATIC ---
        const boxX = 100, boxY = 100, boxW = 100, boxH = 100;
        this.ctx.lineWidth = 2;
        this.ctx.strokeStyle = "#000";
        this.ctx.strokeRect(boxX, boxY, boxW, boxH);

        // Labels
        this.ctx.font = "bold 20px Courier New";
        this.ctx.fillStyle = "#000";
        this.ctx.fillText("DFF", boxX + 30, boxY + 55);

        // Inputs
        // D
        this.ctx.font = "14px Arial";
        this.ctx.fillText("D", boxX - 15, boxY + 30);
        this.drawWire(boxX - 50, boxY + 25, boxX, boxY + 25, state.d, this.colors.high);

        // Clk (Triangle marker)
        this.ctx.beginPath();
        this.ctx.moveTo(boxX, boxY + 70);
        this.ctx.lineTo(boxX + 15, boxY + 77);
        this.ctx.lineTo(boxX, boxY + 85);
        this.ctx.stroke();
        this.ctx.fillText("CLK", boxX - 30, boxY + 80);
        this.drawWire(boxX - 50, boxY + 77, boxX, boxY + 77, state.clk, this.colors.clock);

        // Output
        // Q
        this.ctx.fillText("Q", boxX + boxW + 5, boxY + 50);
        this.drawWire(boxX + boxW, boxY + 50, boxX + boxW + 50, boxY + 50, state.q, this.colors.high);
        // Bulb
        this.ctx.beginPath();
        this.ctx.arc(boxX + boxW + 60, boxY + 50, 10, 0, Math.PI * 2);
        this.ctx.fillStyle = state.q ? "#0F0" : "#EEE"; // Green LED
        this.ctx.fill();
        this.ctx.stroke();


        // --- 2. OSCILLOSCOPE (Right Side) ---
        const graphX = 300;
        const graphW = 250;
        const rowH = 60;

        // Draw axes
        this.ctx.strokeStyle = "#EEE";
        this.ctx.beginPath();
        this.ctx.moveTo(graphX, 50); this.ctx.lineTo(graphX + graphW, 50); // D Axis
        this.ctx.moveTo(graphX, 150); this.ctx.lineTo(graphX + graphW, 150); // CLK Axis
        this.ctx.moveTo(graphX, 250); this.ctx.lineTo(graphX + graphW, 250); // Q Axis
        this.ctx.stroke();

        this.ctx.fillStyle = "#000";
        this.ctx.font = "12px Courier New";
        this.ctx.fillText("Data (D)", graphX, 40);
        this.drawSignal(graphX, 50, graphW, state.history.d, this.colors.high);

        this.ctx.fillStyle = "red";
        this.ctx.fillText("Clock (CLK)", graphX, 140);
        this.drawSignal(graphX, 150, graphW, state.history.clk, this.colors.clock);

        this.ctx.fillStyle = "green";
        this.ctx.fillText("Output (Q)", graphX, 240);
        this.drawSignal(graphX, 250, graphW, state.history.q, "#0F0");

        // Update text status
        const statusEl = this.container.querySelector('#status-text');
        if (state.clk) {
            statusEl.textContent = "CLOCK HIGH (Q is frozen)";
            statusEl.style.color = "red";
        } else {
            statusEl.textContent = "CLOCK LOW (Waiting for Edge)";
            statusEl.style.color = "#888";
        }
    }

    drawWire(x1, y1, x2, y2, val, highColor) {
        this.ctx.beginPath();
        this.ctx.strokeStyle = val ? highColor : this.colors.low;
        this.ctx.lineWidth = 3;
        this.ctx.moveTo(x1, y1);
        this.ctx.lineTo(x2, y2);
        this.ctx.stroke();
    }

    drawSignal(startX, zeroY, width, data, color) {
        this.ctx.beginPath();
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = 2;

        const step = width / data.length;
        const amp = 30; // Height of signal

        for (let i = 0; i < data.length; i++) {
            const x = startX + (i * step);
            const y = zeroY - (data[i] * amp);

            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                // Square wave drawing: Horizontal then Vertical
                const prevY = zeroY - (data[i - 1] * amp);
                this.ctx.lineTo(x, prevY);
                this.ctx.lineTo(x, y);
            }
        }
        this.ctx.stroke();
    }
}
