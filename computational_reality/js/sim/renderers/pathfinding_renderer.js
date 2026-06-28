
export class PathfindingRenderer {
    constructor(containerId) {
        console.log("PathfindingRenderer: Initializing...");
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
        const title = this.container.dataset.title || "Lab 28: Distances Lies";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET_GRID">Grid (Local)</button>
                    <button class="sim-btn" data-action="RESET_RANDOM">Random (Scattered)</button>
                    <button class="sim-btn" data-action="STEP">Step BFS</button>
                </div>
            </div>
            
            <div class="pf-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff; display: flex; flex-direction: column; align-items: center;">
                
                <div style="width: 100%; display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px; border-radius: 4px;">
                    <div>Graph: <span id="pf-mode" style="font-weight: bold;">GRID</span></div>
                    <div>Explored: <span id="pf-visited">0</span>/16</div>
                    <div>Cycles: <span id="pf-cycles" style="font-weight: bold; color: blue;">0</span></div>
                </div>

                <div id="pf-viz" style="
                    position: relative;
                    width: 300px;
                    height: 300px;
                    margin-bottom: 20px;
                    border: 1px dashed #CCC;
                "></div>
                
                <div id="pf-msg" style="text-align: center; color: #666; font-style: italic;">Ready.</div>
                
                <div style="margin-top: 15px; font-size: 11px; color: #888; width: 100%;">
                    * Grid Edge: Close in memory. Prefetcher hits. Low Latency.
                    <br>
                    * Random Edge: Far in memory. TLB/Cache Miss. High Latency.
                </div>
            </div>
        `;
    }

    render(state) {
        const modeDisp = this.container.querySelector('#pf-mode');
        const cycDisp = this.container.querySelector('#pf-cycles');
        const visDisp = this.container.querySelector('#pf-visited');
        const viz = this.container.querySelector('#pf-viz');
        const msg = this.container.querySelector('#pf-msg');

        if (!modeDisp) return;

        modeDisp.textContent = state.mode;
        visDisp.textContent = state.visited.length;

        cycDisp.textContent = state.cycle;
        cycDisp.style.color = state.mode === 'RANDOM' && state.cycle > 200 ? 'red' : 'green';
        msg.textContent = state.msg;

        // Visual Layout Calculation
        const positions = {};
        if (state.mode === 'GRID') {
            // 4x4 Grid
            const padding = 20; // %
            const step = 20;
            for (let i = 0; i < 16; i++) {
                const r = Math.floor(i / 4);
                const c = i % 4;
                positions[i] = { x: 20 + c * 20, y: 20 + r * 20 };
            }
        } else {
            // Circle layout for Random
            const cx = 50;
            const cy = 50;
            const radius = 35;
            for (let i = 0; i < 16; i++) {
                const angle = (i / 16) * Math.PI * 2;
                positions[i] = {
                    x: cx + radius * Math.cos(angle),
                    y: cy + radius * Math.sin(angle)
                };
            }
        }

        let html = '';

        // 1. Draw Edges (SVG)
        html += '<svg style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 1;">';
        state.nodes.forEach(node => {
            node.neighbors.forEach(neighbor => {
                // To avoid drawing duplicates, only draw if id < neighbor? 
                // No, directed edges in model technically but visualization can be undirected looking.
                const p1 = positions[node.id];
                const p2 = positions[neighbor];
                const isVisited = state.visited.includes(node.id) && state.visited.includes(neighbor);
                const color = isVisited ? '#999' : '#EEE';
                const width = isVisited ? 2 : 1;
                html += `<line x1="${p1.x}%" y1="${p1.y}%" x2="${p2.x}%" y2="${p2.y}%" stroke="${color}" stroke-width="${width}" />`;
            });
        });
        html += '</svg>';

        // 2. Draw Nodes
        for (let i = 0; i < 16; i++) {
            const pos = positions[i];
            let bg = '#EEE';
            let border = '1px solid #CCC';

            if (state.visited.includes(i)) {
                bg = state.mode === 'GRID' ? '#C8E6C9' : '#EF9A9A';
                border = state.mode === 'GRID' ? '1px solid #4CAF50' : '1px solid #F44336';
            }
            if (i === state.current) {
                bg = '#FFF9C4';
                border = '2px solid orange';
            }

            html += `
                <div style="
                    position: absolute;
                    left: ${pos.x}%;
                    top: ${pos.y}%;
                    transform: translate(-50%, -50%);
                    width: 25px; height: 25px;
                    background: ${bg};
                    border: ${border};
                    border-radius: 50%;
                    display: flex; align-items: center; justify-content: center;
                    font-size: 10px;
                    z-index: 2;
                    box-shadow: 1px 1px 2px rgba(0,0,0,0.1);
                    transition: all 0.3s ease;
                ">${i}</div>
            `;
        }

        viz.innerHTML = html;
    }
}
