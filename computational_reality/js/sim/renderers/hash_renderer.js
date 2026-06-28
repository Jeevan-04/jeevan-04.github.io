
export class HashRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'INSERT') {
                    // Generate random value
                    const val = Math.floor(Math.random() * 1000);
                    this.callback({ type: 'INSERT', value: val });
                } else if (action === 'MODE_PROBING') {
                    this.callback({ type: 'MODE_PROBING' });
                } else if (action === 'MODE_CHAINING') {
                    this.callback({ type: 'MODE_CHAINING' });
                } else if (action === 'RESET') {
                    this.callback({ type: 'RESET' });
                }
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 18: Probability";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="MODE_PROBING">Linear Probing</button>
                    <button class="sim-btn" data-action="MODE_CHAINING">Separate Chaining</button>
                    <button class="sim-btn" data-action="INSERT">Insert Random</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div class="hash-container" style="padding: 20px; font-family: monospace;">
                
                <!-- Metrics -->
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px; border: 1px solid #CCC;">
                    <div>Mode: <span id="hash-mode" style="font-weight: bold;">PROBING</span></div>
                    <div>Collisions: <span id="hash-collisions" style="font-weight: bold; color: orange;">0</span></div>
                    <div>Est. Cost: <span id="hash-cycles" style="font-weight: bold; color: #D00;">0</span></div>
                </div>

                <!-- Buckets -->
                <div class="buckets" style="display: flex; gap: 5px; overflow-x: auto; padding-bottom: 30px;">
                    <!-- Injected -->
                </div>
                
                <div id="hash-msg" style="margin-top: 10px; color: #666; font-size: 12px; height: 1.5em;">Wait for keys...</div>
            </div>
        `;
    }

    render(state) {
        const bucketsContainer = this.container.querySelector('.buckets');
        const modeDisp = this.container.querySelector('#hash-mode');
        const colDisp = this.container.querySelector('#hash-collisions');
        const costDisp = this.container.querySelector('#hash-cycles');
        const msg = this.container.querySelector('#hash-msg');

        modeDisp.textContent = state.mode === 'PROBING' ? "LINEAR PROBING (Cache Friendly)" : "SEPARATE CHAINING (Cache Killer)";
        colDisp.textContent = state.collisions;
        costDisp.textContent = state.cycles;

        if (state.lastAction) {
            msg.textContent = `Inserted ${state.lastAction.value} at Hash ${state.lastAction.value % 16}. Result: ${state.lastAction.result || 'OK'}`;
        }

        let html = '';

        state.buckets.forEach((content, i) => {
            // Check if this bucket was part of the last action's path
            const isAhs = state.lastAction && state.lastAction.path.includes(i);
            const isStart = state.lastAction && (state.lastAction.value % 16 === i);

            let highlight = '';
            if (isStart) highlight = 'border-bottom: 3px solid blue;';
            if (isAhs) highlight += 'background: #EFF;';

            if (state.mode === 'PROBING') {
                // Single slot
                const filled = content !== null;
                const val = filled ? content : '';
                const bg = filled ? '#DFD' : '#FFF';

                html += `
                    <div style="
                        min-width: 40px; height: 60px; 
                        border: 1px solid #999; 
                        background: ${bg}; ${highlight}
                        display: flex; flex-direction: column; align-items: center; justify-content: center;
                    ">
                        <div style="font-size: 9px; color: #888;">${i}</div>
                        <div style="font-weight: bold;">${val}</div>
                    </div>
                `;
            } else {
                // Chaining - List
                // Bucket is Head
                const list = content; // Array of values

                let chainHtml = '';
                list.forEach(v => {
                    chainHtml += `
                        <div style="
                            width: 30px; height: 30px; 
                            border: 1px solid red; 
                            background: #FEE; margin-top: 2px;
                            display: flex; align-items: center; justify-content: center; font-size: 9px;
                        ">${v}</div>
                    `;
                });

                html += `
                     <div style="
                        min-width: 40px; 
                        display: flex; flex-direction: column; align-items: center;
                     ">
                        <div style="
                            width: 40px; height: 30px; 
                            border: 1px solid #999; 
                            background: #FFF; ${highlight}
                            display: flex; align-items: center; justify-content: center;
                            font-size: 9px; color: #888;
                        ">${i}</div>
                        <div style="display: flex; flex-direction: column;">
                            ${chainHtml}
                        </div>
                     </div>
                `;
            }
        });

        bucketsContainer.innerHTML = html;
    }
}
