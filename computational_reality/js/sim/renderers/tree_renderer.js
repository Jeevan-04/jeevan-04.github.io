
export class TreeRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'SEARCH') {
                    this.callback({ type: 'SEARCH', value: 42 });
                } else if (action === 'MODE_BST') {
                    this.callback({ type: 'MODE_BST' });
                } else if (action === 'MODE_BTREE') {
                    this.callback({ type: 'MODE_BTREE' });
                } else if (action === 'RESET') {
                    this.callback({ type: 'RESET' });
                }
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 19: Hierarchy";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="MODE_BST">Binary Tree</button>
                    <button class="sim-btn" data-action="MODE_BTREE">B-Tree</button>
                    <button class="sim-btn" data-action="SEARCH">Search 42</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div class="tree-container" style="padding: 20px; font-family: monospace; text-align: center;">
                
                <!-- Metrics -->
                <div style="display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px; border: 1px solid #CCC;">
                    <div>Structure: <span id="tree-mode" style="font-weight: bold;">BST</span></div>
                    <div>Latency Hops: <span id="tree-cost" style="font-weight: bold; color: #D00;">0</span></div>
                </div>

                <!-- Visualization Area -->
                <div class="tree-vis" style="min-height: 250px; position: relative;">
                    <!-- Injected -->
                </div>
                
                <div id="tree-msg" style="margin-top: 10px; color: #666; font-size: 12px; height: 1.5em; font-style: italic;">
                    Select a structure and Search.
                </div>
            </div>
        `;
    }

    render(state) {
        const vis = this.container.querySelector('.tree-vis');
        const modeDisp = this.container.querySelector('#tree-mode');
        const costDisp = this.container.querySelector('#tree-cost');
        const msg = this.container.querySelector('#tree-msg');

        modeDisp.textContent = state.mode === 'BST' ? "BINARY TREE (Pointer Hell)" : "B-TREE (Cache Friendly)";
        costDisp.textContent = state.cycles ? `~${state.cycles} Cycles` : "0";
        msg.textContent = state.msg;

        let html = '';

        if (state.mode === 'BST') {
            // Visualize Binary Tree with SVG Lines
            // Coordinates based on a 300x200 area inside the container

            const isPath = (val) => state.path && state.path.includes(val);
            const getNode = (val, x, y) => {
                const active = isPath(val);
                return `
                    <div style="
                        position: absolute; left: ${x}px; top: ${y}px;
                        width: 30px; height: 30px; border-radius: 50%; 
                        border: 2px solid ${active ? 'red' : '#999'};
                        background: ${active ? '#FEE' : '#FFF'};
                        display: flex; align-items: center; justify-content: center;
                        font-weight: bold; z-index: 2; font-size: 11px;
                        box-shadow: 2px 2px 4px rgba(0,0,0,0.1);
                    ">${val}</div>
                `;
            };

            // Layout Centers
            // Root 50: 150, 10
            // L2 20: 80, 60  | L2 80: 220, 60
            // L3 10: 40, 110 | L3 30: 120, 110 | L3 70: 180, 110 | L3 90: 260, 110
            // L4 42: 140, 160 (Child of 30)

            // SVG Lines helper
            const line = (x1, y1, x2, y2) => `
                <line x1="${x1 + 15}" y1="${y1 + 15}" x2="${x2 + 15}" y2="${y2 + 15}" stroke="#999" stroke-width="2" />
            `;

            html = `
                <div style="position: absolute; left: 50%; top: 0; transform: translateX(-150px); width: 300px; height: 210px;">
                    <svg width="300" height="210" style="position: absolute; top: 0; left: 0; z-index: 1;">
                        ${line(150, 10, 80, 60)}   <!-- 50 -> 20 -->
                        ${line(150, 10, 220, 60)}  <!-- 50 -> 80 -->
                        ${line(80, 60, 40, 110)}   <!-- 20 -> 10 -->
                        ${line(80, 60, 120, 110)}  <!-- 20 -> 30 -->
                        ${line(220, 60, 180, 110)} <!-- 80 -> 70 -->
                        ${line(220, 60, 260, 110)} <!-- 80 -> 90 -->
                        ${line(120, 110, 140, 160)} <!-- 30 -> 42 -->
                    </svg>
                    
                    ${getNode(50, 150, 10)}
                    ${getNode(20, 80, 60)}
                    ${getNode(80, 220, 60)}
                    ${getNode(10, 40, 110)}
                    ${getNode(30, 120, 110)}
                    ${getNode(70, 180, 110)}
                    ${getNode(90, 260, 110)}
                    ${getNode(42, 140, 160)}
                </div>
            `;

        } else {
            // B-Tree Visualization with SVG
            const isRootPath = state.path && state.path.length > 0;
            const isLeafPath = state.path && state.path.length > 1;

            html = `
                 <div style="position: absolute; left: 50%; top: 0; transform: translateX(-160px); width: 320px; height: 150px; display: flex; flex-direction: column; align-items: center;">
                    
                    <!-- Root -->
                    <div style="
                        border: 2px solid ${isRootPath ? 'green' : '#999'};
                        background: ${isRootPath ? '#EFE' : '#FFF'};
                        padding: 5px 15px; border-radius: 4px;
                        margin-bottom: 30px; z-index: 2; position: relative;
                        display: flex; gap: 10px;
                        box-shadow: 2px 2px 4px rgba(0,0,0,0.1);
                    ">
                        <span>20</span> <span>|</span> <span>50</span> <span>|</span> <span>80</span>
                    </div>

                    <!-- SVG Connectors -->
                    <!-- Corrected height/position to connect root bottom to children top -->
                    <svg width="320" height="40" style="position: absolute; top: 35px; left: 0; z-index: 1;">
                         <!-- Root center is approx 160. Children are distributed. -->
                         <line x1="160" y1="0" x2="50" y2="40" stroke="#CCC" stroke-width="2" /> <!-- Left -->
                         <line x1="160" y1="0" x2="160" y2="40" stroke="#CCC" stroke-width="2" /> <!-- Mid -->
                         <line x1="160" y1="0" x2="270" y2="40" stroke="#CCC" stroke-width="2" /> <!-- Right -->
                    </svg>

                    <!-- Children container -->
                    <div style="display: flex; gap: 10px; z-index: 2; margin-top: 10px;">
                        <div class="node-sm" style="width: 80px;">[1...19]</div>
                        
                        <div style="
                            border: 2px solid ${isLeafPath ? 'green' : '#999'};
                            background: ${isLeafPath ? '#EFE' : '#FFF'};
                            padding: 5px; border-radius: 4px; font-size: 12px;
                            width: 80px; text-align: center;
                            box-shadow: 2px 2px 4px rgba(0,0,0,0.1);
                        ">
                            30 | <strong>42</strong>
                        </div>

                        <div class="node-sm" style="width: 80px;">[51...99]</div>
                    </div>

                    <style>
                        .node-sm { border: 1px solid #CCC; padding: 5px; border-radius: 2px; background: #EEE; font-size: 10px; color: #888; text-align: center; }
                    </style>
                 </div>
            `;
        }

        vis.innerHTML = html;
    }
}
