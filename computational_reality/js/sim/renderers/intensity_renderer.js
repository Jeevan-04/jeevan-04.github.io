
export class IntensityRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;

        this.container.querySelectorAll('.ai-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const val = parseFloat(e.target.dataset.val);
                this.callback({ type: 'SET_AI', value: val });
            });
        });

        this.container.querySelector('[data-action="RESET"]').addEventListener('click', () => {
            this.callback({ type: 'RESET' });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 39: Roofline";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div style="padding: 15px; background: #fff; border: 1px solid #ddd;">
                
                <div style="margin-bottom: 20px; text-align: center;">
                    <div class="box-label">Algorithm Intensity (Ops per Byte)</div>
                    <div style="display: flex; gap: 10px; justify-content: center; margin-top: 5px;">
                        <button class="sim-btn ai-btn" data-val="1" style="background: #e1f5fe;">1 (Vector Add)</button>
                        <button class="sim-btn ai-btn" data-val="4" style="background: #e8f5e9;">4 (Balanced)</button>
                        <button class="sim-btn ai-btn" data-val="16" style="background: #fff3e0;">16 (Matrix Mul)</button>
                        <button class="sim-btn ai-btn" data-val="64" style="background: #ffebee;">64 (Conv Net)</button>
                    </div>
                </div>

                <div style="display: flex; gap: 40px; justify-content: center; align-items: flex-end; height: 150px;">
                    
                    <!-- Memory Pipe -->
                    <div style="display: flex; flex-direction: column; align-items: center; width: 60px;">
                        <div style="font-size: 10px; font-weight: bold; margin-bottom: 5px;">MEMORY</div>
                        <div style="width: 40px; height: 100px; background: #eee; border: 1px solid #999; position: relative; border-radius: 4px; overflow: hidden;">
                            <div id="ai-mem-bar" style="position: absolute; bottom: 0; width: 100%; height: 0%; background: #2196F3; transition: height 0.5s;"></div>
                        </div>
                        <div id="ai-mem-text" style="font-size: 10px; margin-top: 5px;">0%</div>
                    </div>

                    <!-- ALU Pipe -->
                    <div style="display: flex; flex-direction: column; align-items: center; width: 60px;">
                        <div style="font-size: 10px; font-weight: bold; margin-bottom: 5px;">COMPUTE</div>
                        <div style="width: 40px; height: 100px; background: #eee; border: 1px solid #999; position: relative; border-radius: 4px; overflow: hidden;">
                             <div id="ai-alu-bar" style="position: absolute; bottom: 0; width: 100%; height: 0%; background: #4CAF50; transition: height 0.5s;"></div>
                        </div>
                        <div id="ai-alu-text" style="font-size: 10px; margin-top: 5px;">0%</div>
                    </div>

                </div>
                
                <div style="text-align: center; margin-top: 10px;">
                    <div class="box-label">Bottleneck: <span id="ai-bottle" style="font-weight: bold; color: #F44336;">-</span></div>
                </div>

                <div id="ai-msg" style="margin-top: 15px; font-style: italic; color: #666; font-size: 12px; text-align: center;">Ready.</div>
            </div>
        `;
    }

    render(state) {
        const memBar = this.container.querySelector('#ai-mem-bar');
        const aluBar = this.container.querySelector('#ai-alu-bar');
        const memText = this.container.querySelector('#ai-mem-text');
        const aluText = this.container.querySelector('#ai-alu-text');
        const bottleEl = this.container.querySelector('#ai-bottle');
        const msgEl = this.container.querySelector('#ai-msg');

        if (!memBar) return;

        msgEl.textContent = state.msg;
        bottleEl.textContent = state.stats.bottleneck;

        memBar.style.height = `${state.stats.memUtil}%`;
        aluBar.style.height = `${state.stats.aluUtil}%`;

        memText.textContent = `${state.stats.memUtil}%`;
        aluText.textContent = `${state.stats.aluUtil}%`;

        // Color code saturation
        if (state.stats.memUtil >= 100) memBar.style.backgroundColor = '#F44336';
        else memBar.style.backgroundColor = '#2196F3';

        if (state.stats.aluUtil >= 100) aluBar.style.backgroundColor = '#F44336';
        else aluBar.style.backgroundColor = '#4CAF50';
    }
}
