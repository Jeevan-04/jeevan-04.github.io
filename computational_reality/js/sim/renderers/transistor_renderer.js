/*
 * Transistor Renderer
 * Visualizes the MOSFET state with clearer schematic and tooltips.
 */

export class TransistorRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.setupUI();
    }

    setupUI() {
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title" title="Unit Test 01: MOSFET">Lab 01: The N-Type Switch</span>
                <div class="sim-controls">
                    <button data-action="5V" title="Apply 5 Volts to Gate (Open Valve)">APPLY 5V</button>
                    <button data-action="0V" title="Release Voltage (Close Valve)">REL 0V</button>
                </div>
            </div>
            <div class="sim-metrics">
                <span class="term" data-tooltip="Total Energy wasted by switching the state.">E</span>: 
                <span id="metric-energy" class="metric-value">0</span> pJ | 
                <span class="term" data-tooltip="Drain-Source Current. The flow of electrons.">I_ds</span>: 
                <span id="metric-current" class="metric-value">0</span> mA
            </div>
            <div class="sim-canvas">
                <!-- DIAGRAM: N-MOSFET SCHEMATIC -->
                
                <!-- 1. Source (Left) -->
                <div class="wire" style="top: 90px; left: 20px; width: 60px;" title="Source Connection (Input)"></div>
                
                <!-- 2. Gate (Top Control) -->
                <div class="wire" style="top: 50px; left: 110px; height: 40px; width: 2px;" title="Gate Terminal (Control)"></div>
                <div style="position: absolute; top: 90px; left: 80px; width: 60px; height: 4px; background: #000;" title="Gate Plate (Capacitor)"></div>
                
                <!-- 3. Channel (The Gap) -->
                <div id="channel-gap" style="position: absolute; top: 98px; left: 80px; width: 60px; height: 4px; background: #CCC;" title="The Channel (Silicon Body). Effectively an insulator until field applied."></div>

                <!-- 4. Drain (Right) -->
                <div class="wire" style="top: 90px; left: 140px; width: 60px;" title="Drain Connection (Output)"></div>

                <!-- Output Bulb -->
                <div class="output-bulb" id="out-bulb" style="position: absolute; right: 50px; top: 80px;" title="Output Verification (Light)"></div>
                
                <!-- Annotations -->
                <div style="position: absolute; top: 30px; left: 105px; font-size: 10px;">GATE (V_g)</div>
                <div style="position: absolute; top: 110px; left: 30px; font-size: 10px;">SOURCE</div>
                <div style="position: absolute; top: 110px; left: 160px; font-size: 10px;">DRAIN</div>

            </div>
        `;

        // Bind clicks
        this.container.querySelectorAll('button').forEach(btn => {
            btn.addEventListener('click', () => {
                const val = btn.dataset.action === '5V' ? 5 : 0;
                this.callback({ type: 'APPLY_VOLTAGE', value: val });
            });
        });
    }

    bindInput(callback) {
        this.callback = callback;
    }

    render(state, metrics) {
        const channel = this.container.querySelector('#channel-gap');
        const bulb = this.container.querySelector('#out-bulb');
        const energyText = this.container.querySelector('#metric-energy');
        const currentText = this.container.querySelector('#metric-current');

        // Update Text
        energyText.textContent = metrics.energy;
        currentText.textContent = state.drainCurrent;

        // Visuals
        if (state.isOn) {
            // CONDUCTING STATE
            channel.style.background = '#000'; // Bridge formed
            channel.title = "Channel: CONDUCTING (Electrons pulled by field)";

            bulb.style.backgroundColor = '#FFFF00'; // ON
            bulb.title = "Output: HIGH (Logic 1)";
            bulb.style.boxShadow = "0 0 10px #FF0";
        } else {
            // BLOCKING STATE
            channel.style.background = '#CCC'; // Insulator
            channel.title = "Channel: BLOCKING (Depletion Region)";

            bulb.style.backgroundColor = '#FFF'; // OFF
            bulb.title = "Output: LOW (Logic 0)";
            bulb.style.boxShadow = "none";
        }
    }
}
