
export class PipelineRenderer {
    constructor(containerId) {
        console.log("PipelineRenderer: Mounting to", containerId);
        this.container = document.getElementById(containerId);
        if (!this.container) {
            console.error("PipelineRenderer: Container not found", containerId);
            return;
        }
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'STEP') {
                    this.callback({ type: 'STEP' });
                } else if (action === 'MODE_SCALAR') {
                    this.callback({ type: 'MODE_SCALAR' });
                } else if (action === 'MODE_PIPELINE') {
                    this.callback({ type: 'MODE_PIPELINE' });
                } else if (action === 'RESET') {
                    this.callback({ type: 'RESET' });
                }
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 20: The Factory";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="MODE_SCALAR">Scalar (Serial)</button>
                    <button class="sim-btn" data-action="MODE_PIPELINE">Pipelined (Parallel)</button>
                    <button class="sim-btn" data-action="STEP">Step Clock (+1)</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div class="pipe-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff;">
                
                <!-- Metrics -->
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px; border: 1px solid #CCC; border-radius: 4px;">
                    <div>Mode: <span id="pipe-mode" style="font-weight: bold; color: #2196F3;">PIPELINE</span></div>
                    <div>Clock Cycle: <span id="pipe-clock" style="font-weight: bold;">0</span></div>
                    <div>Retired: <span id="pipe-retired" style="font-weight: bold; color: green;">0</span></div>
                </div>

                <!-- High Level Assembly Line Viz -->
                <div class="assembly-line" style="display: flex; gap: 10px; justify-content: center; margin-bottom: 30px; min-height: 80px;">
                    <!-- Rendered in JS -->
                </div>

                <!-- Waterfall Diagram -->
                <div class="waterfall" style="
                    border-top: 2px solid #EEE; 
                    padding-top: 10px; 
                    font-size: 11px;
                ">
                    <!-- History Table -->
                </div>
            </div>
        `;
    }

    render(state) {
        const assembly = this.container.querySelector('.assembly-line');
        const waterfall = this.container.querySelector('.waterfall');
        const modeDisp = this.container.querySelector('#pipe-mode');
        const clockDisp = this.container.querySelector('#pipe-clock');
        const retiredDisp = this.container.querySelector('#pipe-retired');

        if (!assembly) return; // Guard

        modeDisp.textContent = state.mode === 'SCALAR' ? "SCALAR (One at a time)" : "PIPELINED (The Assembly Line)";
        clockDisp.textContent = state.cycle;
        retiredDisp.textContent = state.retired;

        // Assembly Line
        // 5 Boxes with current content
        const stages = ['IF', 'ID', 'EX', 'MEM', 'WB'];
        const colors = {
            'IF': '#BBDEFB', 'ID': '#FFECB3', 'EX': '#FFCDD2', 'MEM': '#C8E6C9', 'WB': '#E1BEE7'
        };
        const content = state.stages;

        let assemblyHtml = '';
        stages.forEach(s => {
            const item = content[s] || '<span style="color:#CCC;">--</span>';
            // Visual cue: if item is "null", it's a bubble

            assemblyHtml += `
                <div style="
                    width: 70px; height: 90px; 
                    border: 2px solid #777; 
                    background: ${colors[s]};
                    border-radius: 6px;
                    display: flex; flex-direction: column; align-items: center; justify-content: center;
                    position: relative;
                    box-shadow: 2px 2px 5px rgba(0,0,0,0.1);
                ">
                    <div style="font-weight: bold; font-size: 11px; margin-bottom: 5px; color: #333;">${s}</div>
                    <div style="font-size: 13px; font-weight: bold; color: #000;">${item}</div>
                    ${s !== 'WB' ? '<div style="position: absolute; right: -12px; top: 38px; color: #999; font-weight:bold;">&rarr;</div>' : ''}
                </div>
            `;
        });
        assembly.innerHTML = assemblyHtml;

        // Waterfall History
        let waterHtml = `
            <table style="width: 100%; border-collapse: collapse; text-align: center;">
                <tr style="border-bottom: 1px solid #999; color: #666;">
                    <th style="padding: 4px;">Cycle</th>
                    <th style="padding: 4px;">IF</th>
                    <th style="padding: 4px;">ID</th>
                    <th style="padding: 4px;">EX</th>
                    <th style="padding: 4px;">MEM</th>
                    <th style="padding: 4px;">WB</th>
                </tr>
        `;

        // Show last 8 cycles
        state.history.forEach(row => {
            waterHtml += `
                <tr style="border-bottom: 1px solid #EEE;">
                    <td style="color: #888; padding: 4px;">${row.cycle}</td>
                    <td style="background:${row.IF ? colors.IF : 'transparent'}; padding: 2px;">${row.IF || ''}</td>
                    <td style="background:${row.ID ? colors.ID : 'transparent'}; padding: 2px;">${row.ID || ''}</td>
                    <td style="background:${row.EX ? colors.EX : 'transparent'}; padding: 2px;">${row.EX || ''}</td>
                    <td style="background:${row.MEM ? colors.MEM : 'transparent'}; padding: 2px;">${row.MEM || ''}</td>
                    <td style="background:${row.WB ? colors.WB : 'transparent'}; padding: 2px;">${row.WB || ''}</td>
                </tr>
            `;
        });

        waterHtml += `</table>`;
        waterfall.innerHTML = waterHtml;
    }
}
