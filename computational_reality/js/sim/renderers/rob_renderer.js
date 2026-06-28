
export class RobRenderer {
    constructor(containerId) {
        console.log("RobRenderer: Mounting to", containerId);
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'STEP') {
                    this.callback({ type: 'STEP' });
                } else if (action === 'RESET') {
                    this.callback({ type: 'RESET' });
                }
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 21: Pseudo-Order";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="STEP">Step Clock</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div class="rob-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff;">
                
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px;">
                    <div>Cycle: <span id="rob-cycle" style="font-weight: bold;">0</span></div>
                    <div style="color:#666; font-size:12px;" id="rob-msg"></div>
                </div>

                <!-- ROB Visualization -->
                <div style="display: flex; gap: 20px; align-items: flex-start;">
                    
                    <!-- The ROB Queue -->
                    <div style="flex: 1;">
                        <div style="text-align:center; font-weight:bold; margin-bottom:10px;">Reorder Buffer (ROB)</div>
                        <div class="rob-queue" style="display: flex; flex-direction: column; gap: 5px; border: 2px solid #333; padding: 10px; min-height: 150px; background: #FAFAFA;">
                            <!-- Injected -->
                        </div>
                        <div style="text-align: center; font-size: 10px; color: #888; margin-top: 5px;">
                            &uarr; Head (Commits Here) | Tail (Issues Here) &darr;
                        </div>
                    </div>

                    <!-- Retired Logs -->
                    <div style="flex: 1; border-left: 1px solid #eee; padding-left: 20px;">
                        <div style="font-weight:bold; margin-bottom:10px;">Committed (Program Order)</div>
                        <div class="rob-retired" style="font-size: 12px; color: green;"></div>
                    </div>

                </div>

            </div>
        `;
    }

    render(state) {
        const cycleDisp = this.container.querySelector('#rob-cycle');
        const msgDisp = this.container.querySelector('#rob-msg');
        const queueDiv = this.container.querySelector('.rob-queue');
        const retiredDiv = this.container.querySelector('.rob-retired');

        if (!queueDiv) return;

        cycleDisp.textContent = state.cycle;
        msgDisp.textContent = state.msg;

        // Render ROB Items
        let qHtml = '';
        if (state.rob.length === 0) {
            qHtml = '<div style="color:#ccc; text-align:center; padding:20px;">Buffer Empty</div>';
        } else {
            state.rob.forEach((instr, idx) => {
                // Style based on state
                let bg = '#EEE';
                let status = 'Executing...';
                let border = '1px solid #CCC';

                if (instr.state === 'DONE') {
                    bg = '#E8F5E9'; // Greenish
                    status = 'DONE (Waiting to Commit)';
                    border = '2px solid #4CAF50';
                } else {
                    bg = '#FFF3E0'; // Orangeish
                    status = `Executing (${instr.remaining} cycles left)`;
                }

                // If Head and Done, highlight allowing commit
                if (idx === 0 && instr.state === 'DONE') {
                    bg = '#C8E6C9';
                    status = 'DONE & READY TO COMMIT';
                }

                qHtml += `
                    <div style="background: ${bg}; border: ${border}; padding: 8px; border-radius: 4px; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <span style="font-weight:bold;">#${instr.id}</span> 
                            <span style="margin-left:5px;">${instr.op}</span>
                        </div>
                        <div style="font-size: 10px; color: #555;">${status}</div>
                    </div>
                `;
            });
        }
        queueDiv.innerHTML = qHtml;

        // Render Retired
        let rHtml = '';
        state.retired.forEach(instr => {
            rHtml += `<div>Instr #${instr.id} ${instr.op} <span style="color:#999;">(Committed at Cycle ${state.cycle})</span></div>`;
        });
        retiredDiv.innerHTML = rHtml;
    }
}
