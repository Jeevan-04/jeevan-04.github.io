/*
 * HIERARCHY_RENDERER.JS - Visualizing Distances
 * Visualization:
 * - A vertical ladder or horizontal timeline.
 * - Shows "Computer Time" vs "Human Time".
 * - 1 Cycle = 1 Second.
 */

export class HierarchyRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.model = null;
        this.initializeDOM();
    }

    initializeDOM() {
        this.container.innerHTML = `
            <div class="hierarchy-sim">
                <div class="sim-header"><span class="sim-title">Lab 10: The Ladder</span></div>
                <div class="hierarchy-controls">
                    <button class="level-btn active" data-level="reg">Registers</button>
                    <button class="level-btn" data-level="l1">L1 Cache</button>
                    <button class="level-btn" data-level="l2">L2 Cache</button>
                    <button class="level-btn" data-level="ram">Main RAM</button>
                    <button class="level-btn" data-level="disk">SSD / Net</button>
                </div>
                <div class="hierarchy-display">
                    <div class="vis-column machine-scale">
                        <h3>Machine Scale</h3>
                        <div class="metric-box">
                            <span class="label">Cycles:</span>
                            <span class="value" id="cycle-val">0</span>
                        </div>
                    </div>
                    <div class="vis-column human-scale">
                        <h3>If 1 Cycle = 1 Second...</h3>
                        <div class="metaphor-box" id="metaphor-display">
                            <!-- Metaphor goes here -->
                        </div>
                    </div>
                </div>
                <div class="hierarchy-bar-container">
                    <div class="hierarchy-bar" id="dist-bar"></div>
                </div>
            </div>
        `;

        // Initial binding (will be overwritten by bindInput, but kept for safety)
        this.container.querySelectorAll('.level-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const level = btn.dataset.level;
                if (window.sim) window.sim.input(this.container.id, { type: 'SELECT_LEVEL', level });
            });
        });
    }

    bindInput(callback) {
        this.inputCallback = callback;
        console.log("HierarchyRenderer: bindInput ready (using fallback window.sim for now)");
        // Disable node replacement to reliable use window.sim listeners set in initializeDOM
        // this.container.querySelectorAll('.level-btn').forEach(...)
    }

    render(model) {
        console.log("HierarchyRenderer: Rendering with state:", model);
        this.model = model;

        if (!model || !model.selectedLevel) {
            console.error("HierarchyRenderer: Invalid model/state received!", model);
            return;
        }

        // Update Buttons
        this.container.querySelectorAll('.level-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.level === model.selectedLevel);
        });

        // Data for levels
        const DATA = {
            'reg': { cycles: '0-1', metaphor: 'Your heartbeat.<br>(Immediate)', color: '#FF0055', width: '1%' },
            'l1': { cycles: '3-4', metaphor: 'Pick up a book from your desk.<br>(3 seconds)', color: '#FF5500', width: '5%' },
            'l2': { cycles: '10-20', metaphor: 'Walk to the bookshelf in the room.<br>(15 seconds)', color: '#FFAA00', width: '15%' },
            'ram': { cycles: '100-300', metaphor: 'Walk to the coffee machine down the hall.<br>(4 minutes)', color: '#00AAFF', width: '40%' },
            'disk': { cycles: '1,000,000+', metaphor: '<strong>Travel to Mars.</strong><br>(Years)', color: '#5500FF', width: '100%' }
        };

        const current = DATA[model.selectedLevel];
        if (!current) {
            console.error(`HierarchyRenderer: Unknown level '${model.selectedLevel}'`);
            return;
        }

        // Update Text
        this.container.querySelector('#cycle-val').textContent = current.cycles;
        this.container.querySelector('#metaphor-display').innerHTML = current.metaphor;

        // Update Bar
        const bar = this.container.querySelector('#dist-bar');
        bar.style.width = current.width;
        bar.style.backgroundColor = current.color;
    }
}
