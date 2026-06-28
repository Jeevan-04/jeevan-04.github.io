/*
 * MESI_RENDERER.JS
 * Visualization:
 * - Core A and Core B boxes.
 * - RAM box.
 * - Bus messages.
 */

export class MesiRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.model = null;
        this.initializeDOM();
    }

    initializeDOM() {
        this.container.innerHTML = `
            <div class="mesi-sim">
                <div class="sim-header"><span class="sim-title">Lab 14: The Disagreement</span></div>
                <div class="bus-status" id="bus-msg">Bus Idle</div>
                
                <div class="cores-container">
                    <div class="core-box" id="core-a">
                        <h3>Core A</h3>
                        <div class="cache-line" id="line-a">
                            <div class="state-badge" id="state-a">I</div>
                            <div class="value-display" id="val-a">--</div>
                        </div>
                        <div class="core-controls">
                            <button class="btn btn-sm btn-primary" id="btn-read-a">Read</button>
                            <button class="btn btn-sm btn-danger" id="btn-write-a">Write</button>
                        </div>
                    </div>

                    <div class="core-box" id="core-b">
                        <h3>Core B</h3>
                        <div class="cache-line" id="line-b">
                            <div class="state-badge" id="state-b">I</div>
                            <div class="value-display" id="val-b">--</div>
                        </div>
                        <div class="core-controls">
                            <button class="btn btn-sm btn-primary" id="btn-read-b">Read</button>
                            <button class="btn btn-sm btn-danger" id="btn-write-b">Write</button>
                        </div>
                    </div>
                </div>

                <div class="ram-box">
                    <h3>Main RAM</h3>
                    <div>Value: <span id="ram-val">0</span></div>
                </div>
            </div>
        `;

        // Bind events
        this.container.querySelector('#btn-read-a').onclick = () => window.sim.input(this.container.id, { type: 'MESI_READ', core: 'A' });
        this.container.querySelector('#btn-write-a').onclick = () => window.sim.input(this.container.id, { type: 'MESI_WRITE', core: 'A' });
        this.container.querySelector('#btn-read-b').onclick = () => window.sim.input(this.container.id, { type: 'MESI_READ', core: 'B' });
        this.container.querySelector('#btn-write-b').onclick = () => window.sim.input(this.container.id, { type: 'MESI_WRITE', core: 'B' });
    }

    bindInput(callback) {
        this.inputCallback = callback;

        const bindBtn = (id, payload) => {
            const btn = this.container.querySelector(id);
            if (btn) {
                const newBtn = btn.cloneNode(true);
                btn.parentNode.replaceChild(newBtn, btn);
                newBtn.addEventListener('click', () => {
                    if (this.inputCallback) this.inputCallback(payload);
                });
            }
        };

        bindBtn('#btn-read-a', { type: 'MESI_READ', core: 'A' });
        bindBtn('#btn-write-a', { type: 'MESI_WRITE', core: 'A' });
        bindBtn('#btn-read-b', { type: 'MESI_READ', core: 'B' });
        bindBtn('#btn-write-b', { type: 'MESI_WRITE', core: 'B' });
    }

    render(model) {
        // Update Bus
        this.container.querySelector('#bus-msg').innerText = model.busAction;

        // Update Core A
        this.updateCore('a', model.coreA);
        // Update Core B
        this.updateCore('b', model.coreB);

        // Update RAM
        this.container.querySelector('#ram-val').innerText = model.ramValue;
    }

    updateCore(id, stateObj) {
        const stateBadge = this.container.querySelector(`#state-${id}`);
        const valDisplay = this.container.querySelector(`#val-${id}`);
        const box = this.container.querySelector(`#core-${id}`);

        stateBadge.innerText = stateObj.state;
        stateBadge.className = 'state-badge ' + stateObj.state; // Add class M, E, S, I

        if (stateObj.state === 'I') {
            valDisplay.innerText = '--';
            box.classList.remove('active');
        } else {
            valDisplay.innerText = stateObj.value;
            box.classList.add('active');
        }
    }
}
