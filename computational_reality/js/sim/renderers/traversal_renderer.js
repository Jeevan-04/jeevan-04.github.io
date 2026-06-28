
export class TraversalRenderer {
    constructor(containerId) {
        console.log("TraversalRenderer: Initializing...");
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action) this.callback({ type: action });
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 27: The Latency Chain";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET_ARRAY">Array Scan</button>
                    <button class="sim-btn" data-action="RESET_TREE">Tree Walk</button>
                    <button class="sim-btn" data-action="STEP">Step</button>
                </div>
            </div>
            
            <div class="trav-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff; display: flex; flex-direction: column; align-items: center;">
                
                <!-- Metrics -->
                <div style="width: 100%; display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px; border-radius: 4px;">
                    <div>Mode: <span id="trav-mode" style="font-weight: bold;">TREE</span></div>
                    <div>Cycles: <span id="trav-cycles" style="font-weight: bold; color: blue;">0</span></div>
                </div>

                <!-- Tree Viz Area -->
                <div id="trav-viz" style="
                    position: relative;
                    width: 300px;
                    height: 180px;
                    margin-bottom: 20px;
                    border: 1px dashed #CCC;
                ">
                    <!-- Nodes injected here -->
                </div>
                
                <div id="trav-msg" style="text-align: center; color: #666; font-style: italic;">Ready.</div>

                <div style="margin-top: 15px; font-size: 11px; color: #888; width: 100%;">
                    * Array: N steps * 1 cycle = N. (Prefetched)
                    <br>
                    * Tree: N steps * 20 cycles = 20N. (Dependent Loads)
                </div>
            </div>
        `;
    }

    render(state) {
        const modeDisp = this.container.querySelector('#trav-mode');
        const cycDisp = this.container.querySelector('#trav-cycles');
        const viz = this.container.querySelector('#trav-viz');
        const msg = this.container.querySelector('#trav-msg');

        if (!modeDisp) return;

        modeDisp.textContent = state.mode;

        const isBad = state.cycles > 100;
        cycDisp.textContent = state.cycle;
        cycDisp.style.color = state.mode === 'TREE' && state.cycle > 50 ? 'red' : 'green';
        msg.textContent = state.msg;

        // Coordinate Map (x, y in %)
        // Hardcoded for the specific 15-node perfect tree
        const positions = {
            8: { x: 50, y: 10 },
            4: { x: 25, y: 35 },
            12: { x: 75, y: 35 },
            2: { x: 12.5, y: 60 },
            6: { x: 37.5, y: 60 },
            10: { x: 62.5, y: 60 },
            14: { x: 87.5, y: 60 },
            1: { x: 6, y: 85 },
            3: { x: 19, y: 85 },
            5: { x: 31, y: 85 },
            7: { x: 44, y: 85 },
            9: { x: 56, y: 85 },
            11: { x: 69, y: 85 },
            13: { x: 81, y: 85 },
            15: { x: 94, y: 85 }
        };

        // Edge Connections (Parent -> Child)
        const edges = [
            [8, 4], [8, 12],
            [4, 2], [4, 6],
            [12, 10], [12, 14],
            [2, 1], [2, 3],
            [6, 5], [6, 7],
            [10, 9], [10, 11],
            [14, 13], [14, 15]
        ];

        if (state.mode === 'ARRAY') {
            // Render as flat Line
            let html = '<div style="display: flex; gap: 5px; flex-wrap: wrap; justify-content: center; margin-top: 50px;">';
            for (let i = 1; i <= 15; i++) {
                let bg = '#EEE';
                let border = '1px solid #CCC';

                if (state.visited.includes(i - 1)) {
                    bg = '#C8E6C9';
                    border = '1px solid #4CAF50';
                }

                const myId = i - 1;
                if (myId === state.currentId) {
                    bg = '#FFF9C4';
                    border = '2px solid orange';
                }

                html += `<div style="width: 25px; height: 25px; background: ${bg}; border: ${border}; display: flex; align-items: center; justify-content: center; font-size: 10px;">${i}</div>`;
            }
            html += '</div>';
            viz.innerHTML = html;
        } else {
            // Render as Tree
            let html = '';

            // 1. Draw Edges (SVG Background)
            html += '<svg style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1;">';
            edges.forEach(([p, c]) => {
                const start = positions[p];
                const end = positions[c];
                // Use stroke-dasharray for "pointer" look? Or just solid.
                // Solid grey lines.
                html += `<line x1="${start.x}%" y1="${start.y}%" x2="${end.x}%" y2="${end.y}%" stroke="#CCC" stroke-width="1" />`;
            });
            html += '</svg>';

            // 2. Draw Nodes
            for (const [val, pos] of Object.entries(positions)) {
                let bg = '#EEE';
                let border = '1px solid #CCC';
                const id = parseInt(val) - 1; // ID logic

                if (state.visited.includes(id)) {
                    bg = '#FFCDD2'; // Red for Tree traversal cost
                    border = '1px solid #F44336';
                }

                if (id === state.currentId) {
                    bg = '#FFF9C4';
                    border = '2px solid orange';
                }

                html += `
                    <div style="
                        position: absolute;
                        left: ${pos.x}%;
                        top: ${pos.y}%;
                        transform: translate(-50%, -50%);
                        width: 20px; height: 20px;
                        background: ${bg};
                        border: ${border};
                        border-radius: 50%;
                        display: flex; align-items: center; justify-content: center;
                        font-size: 9px;
                        box-shadow: 1px 1px 2px rgba(0,0,0,0.1);
                        z-index: 2;
                    ">${val}</div>
                `;
            }
            viz.innerHTML = html;
        }
    }
}
