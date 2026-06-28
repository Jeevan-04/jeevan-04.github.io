
export class PathologicalRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
        this.timer = null;
    }

    bindInput(callback) {
        this.callback = callback;

        // Auto-run logic for visual flow
        const run = (type) => {
            if (this.timer) clearInterval(this.timer);
            this.callback({ type: 'RESET' });
            this.callback({ type }); // Set mode
            this.timer = setInterval(() => {
                this.callback({ type: 'TICK' });
            }, 100); // Fast ticks
        };

        this.container.querySelector('[data-action="CONSTANT"]').addEventListener('click', () => run('RUN_CONSTANT'));
        this.container.querySelector('[data-action="PATTERN"]').addEventListener('click', () => run('RUN_PATTERN'));
        this.container.querySelector('[data-action="RANDOM"]').addEventListener('click', () => run('RUN_RANDOM'));
        this.container.querySelector('[data-action="STOP"]').addEventListener('click', () => {
            if (this.timer) clearInterval(this.timer);
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 37: Entropy Attack";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="STOP">Stop</button>
                </div>
            </div>
            
            <div style="padding: 15px; background: #fff; border: 1px solid #ddd;">
                
                <div style="display: flex; gap: 10px; margin-bottom: 20px;">
                    <button class="sim-btn" data-action="CONSTANT" style="flex: 1; border-left: 4px solid #4CAF50;">Constant (T,T...)</button>
                    <button class="sim-btn" data-action="PATTERN" style="flex: 1; border-left: 4px solid #2196F3;">Pattern (T,N...)</button>
                    <button class="sim-btn" data-action="RANDOM" style="flex: 1; border-left: 4px solid #F44336;">Random (Entropy)</button>
                </div>

                <div style="display: flex; gap: 20px; align-items: center;">
                    
                    <!-- Accuracy Metric -->
                    <div style="flex: 1; text-align: center; border: 1px solid #eee; padding: 10px;">
                        <div class="box-label">Predictor Accuracy</div>
                        <div id="path-acc" style="font-size: 32px; font-weight: bold; color: #333;">-</div>
                        <div id="path-subtitle" style="font-size: 10px; color: #666;">Select a source</div>
                    </div>

                    <!-- Stream Visualization -->
                    <div style="flex: 2; display: flex; flex-direction: column; gap: 5px;">
                        <div class="box-label">Prediction Stream (Right is New)</div>
                        <div id="path-stream" style="display: flex; align-items: center; gap: 2px; height: 30px; overflow: hidden;">
                             <!-- Dots -->
                        </div>
                    </div>

                </div>

                <!-- PHT State (Visualizing Confusion) -->
                <div style="margin-top: 20px;">
                    <div class="box-label">Predictor State (PHT)</div>
                    <div id="path-pht" style="display: flex; height: 30px; border: 1px solid #ccc; width: 100%;">
                        <!-- Bars -->
                    </div>
                    <div style="font-size: 10px; color: #888; text-align: center; margin-top: 5px;">
                        Green = Strong T | Red = Strong NT | Grey = Confused (Weak)
                    </div>
                </div>

                <div id="path-msg" style="margin-top: 15px; font-style: italic; color: #666; font-size: 12px; text-align: center;">Ready.</div>
            </div>
        `;
    }

    render(state) {
        const accEl = this.container.querySelector('#path-acc');
        const subEl = this.container.querySelector('#path-subtitle');
        const streamEl = this.container.querySelector('#path-stream');
        const phtEl = this.container.querySelector('#path-pht');
        const msgEl = this.container.querySelector('#path-msg');

        if (!accEl) return;

        accEl.textContent = state.accuracy;
        msgEl.textContent = state.msg;

        if (state.mode === 'RANDOM') {
            accEl.style.color = '#F44336';
            subEl.textContent = "Hardware is guessing. 50/50.";
        } else if (state.mode === 'PATTERN' || state.mode === 'CONSTANT') {
            accEl.style.color = '#4CAF50';
            subEl.textContent = "Hardware learned the pattern.";
        }

        // Render Stream
        streamEl.innerHTML = state.history.map(h => {
            const color = h.isCorrect ? '#4CAF50' : '#F44336';
            return `<div style="width: 10px; height: 10px; background: ${color}; border-radius: 50%;"></div>`;
        }).join('');

        // Render PHT Heatmap
        // We want to see if counters are saturated (Confident) or middle (Confused)
        // 0: Strongly NT (Red)
        // 1: Weakly NT (Light Red/Grey)
        // 2: Weakly T (Light Green/Grey)
        // 3: Strongly T (Green)

        const palette = ["#d32f2f", "#ef9a9a", "#a5d6a7", "#388e3c"];
        // To emphasize confusion, make 1 and 2 look "muddy" or "weak"

        phtEl.innerHTML = state.pht.map(val => {
            return `<div style="flex: 1; background: ${palette[val]}; border-right: 1px solid #fff;"></div>`;
        }).join('');
    }
}
