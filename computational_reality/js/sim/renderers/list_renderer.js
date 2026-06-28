
export class ListRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'STEP') {
                    // Auto-play for effect? Or single step?
                    // Let's do single step for control, or small loop.
                    this.callback({ type: 'STEP' });
                } else if (action === 'MODE_ARRAY') {
                    this.callback({ type: 'MODE_ARRAY' });
                } else if (action === 'MODE_LIST') {
                    this.callback({ type: 'MODE_LIST' });
                } else if (action === 'RESET') {
                    this.callback({ type: 'RESET' });
                }
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 17: Fragmentation";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="MODE_ARRAY">Array (Contiguous)</button>
                    <button class="sim-btn" data-action="MODE_LIST">List (Scattered)</button>
                    <button class="sim-btn" data-action="STEP">Step &rarr;</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div class="list-container" style="padding: 20px; font-family: monospace;">
                
                <!-- Metrics -->
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px; border: 1px solid #CCC;">
                    <div>Mode: <span id="mode-display" style="font-weight: bold;">ARRAY</span></div>
                    <div>Cycles: <span id="cycles-display" style="font-weight: bold; color: #D00;">0</span></div>
                </div>

                <!-- Visual Memory Map -->
                <div class="memory-map" style="display: flex; flex-wrap: wrap; gap: 5px; min-height: 100px;">
                    <!-- Nodes injected here -->
                </div>
                
                <!-- Message -->
                <div id="sim-msg" style="margin-top: 10px; color: #666; font-size: 12px; font-style: italic;">
                    Select a mode and Step through MEMORY.
                </div>
            </div>
        `;
    }

    render(state) {
        const map = this.container.querySelector('.memory-map');
        const modeDisp = this.container.querySelector('#mode-display');
        const cyclesDisp = this.container.querySelector('#cycles-display');
        const msg = this.container.querySelector('#sim-msg');

        modeDisp.textContent = state.mode;
        cyclesDisp.textContent = state.totalCycles;

        let html = '';
        state.nodes.forEach((node, i) => {
            const isActive = (i === state.currentIndex);
            const isVisited = (i < state.currentIndex);

            // Visual Style
            // ARRAY: Tightly packed, Green.
            // LIST: Scattered (we simulate this by margins or just changing color/border style to look "messy").

            let bg = '#FFF';
            let border = '1px solid #CCC';
            let margin = '0';

            if (state.mode === 'LIST') {
                // Visualize fragmentation
                // Random margins to look scattered
                // We can't do real random in render() or it jumps every frame.
                // We should use a deterministic hash of index for visual scatter if we want, 
                // OR just use color coding: Red = Cold/Far.
                bg = '#FFF0F0';
                border = '1px dashed #F00';
            } else {
                bg = '#F0FFF0';
                border = '1px solid #0A0';
            }

            if (isActive) {
                bg = '#FFD700'; // Gold current
                border = '2px solid #000';
            } else if (isVisited) {
                bg = '#CCC'; // Done
            }

            html += `
                <div class="node" style="
                    width: 40px; height: 40px; 
                    background: ${bg}; 
                    border: ${border};
                    display: flex; flex-direction: column; align-items: center; justify-content: center;
                    font-size: 10px;
                    margin-right: ${state.mode === 'LIST' ? '15px' : '2px'}; 
                    margin-bottom: ${state.mode === 'LIST' ? '15px' : '2px'};
                    position: relative;
                ">
                    <span style="font-weight:bold;">${node.value}</span>
                    <span style="font-size:8px; color:#888;">${state.mode === 'LIST' ? 'PTR' : ''}</span>
                    
                    ${state.mode === 'LIST' && i < state.size - 1 ?
                    '<div style="position: absolute; right: -15px; top: 18px; width: 15px; height: 1px; background: #F00;"></div>' : ''}
                </div>
            `;
        });

        map.innerHTML = html;

        if (state.finished) {
            msg.innerHTML = state.mode === 'ARRAY' ?
                "<span style='color:green'><strong>FAST.</strong> Linear Prefetch success. 1 Cycle/Op.</span>" :
                "<span style='color:red'><strong>SLOW.</strong> Pointer chasing killed the pipeline. 200 Cycles/Op.</span>";
        } else {
            msg.textContent = state.mode === 'ARRAY' ? "Accessing contiguous memory..." : "Chasing pointers in the dark...";
        }
    }
}
