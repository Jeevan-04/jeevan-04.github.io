
export class BitRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;

        // Bit Toggles (generated in setupUI)
        this.container.querySelectorAll('.bit-box').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const bit = parseInt(e.target.dataset.bit);
                this.callback({ type: 'TOGGLE_BIT', bit: bit });
            });
        });

        // Presets
        this.container.querySelectorAll('[data-preset]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const valStr = e.target.dataset.val;
                let val = 0;
                if (valStr === 'pi') val = 0x40490FDB; // 3.14159...
                if (valStr === 'neg') val = -1; // 0xFFFFFFFF
                if (valStr === 'text') val = 0x48692100; // 'Hi!' ... depends on endianness visual
                this.callback({ type: 'SET_VALUE', value: val });
            });
        });
    }

    setupUI() {
        // We need 32 checkboxes/buttons for bits
        let bitHtml = '<div class="bit-grid">';
        for (let i = 31; i >= 0; i--) {
            bitHtml += `<div class="bit-col">
                <div class="bit-idx">${i}</div>
                <button class="bit-box" data-bit="${i}">0</button>
            </div>`;
            if (i % 8 === 0 && i !== 0) bitHtml += '<div class="bit-sep"></div>';
        }
        bitHtml += '</div>';

        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">Lab 05: The Interpreter</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-preset="btn" data-val="pi">Load &pi; (Float)</button>
                    <button class="sim-btn" data-preset="btn" data-val="neg">Load -1 (Int)</button>
                    <button class="sim-btn" data-preset="btn" data-val="text">Load Text</button>
                </div>
            </div>
            
            ${bitHtml}

            <div class="sim-interpreters">
                <div class="interp-row">
                    <span class="interp-label">Binary:</span>
                    <span class="interp-val" id="val-bin"></span>
                </div>
                <div class="interp-row">
                    <span class="interp-label">Hex:</span>
                    <span class="interp-val" id="val-hex"></span>
                </div>
                <div class="interp-row">
                    <span class="interp-label">Unsigned Int:</span>
                    <span class="interp-val" id="val-uint"></span>
                </div>
                <div class="interp-row">
                    <span class="interp-label">Signed Int:</span>
                    <span class="interp-val" id="val-int"></span>
                </div>
                <div class="interp-row">
                    <span class="interp-label">Float (IEEE-754):</span>
                    <span class="interp-val" id="val-float"></span>
                </div>
                <div class="interp-row">
                    <span class="interp-label">ASCII (4 Chars):</span>
                    <span class="interp-val" id="val-ascii" style="font-family: monospace;"></span>
                </div>
                <div class="interp-row">
                    <span class="interp-label">Color (RGBA):</span>
                    <div id="val-color-box" style="display:inline-block; width:20px; height:20px; border:1px solid #000; vertical-align:middle; margin-right:10px;"></div>
                    <span class="interp-val" id="val-color-text"></span>
                </div>
            </div>
            
            <style>
                .bit-grid { display: flex; justify-content: center; margin-bottom: 20px; flex-wrap: wrap; }
                .bit-col { display: flex; flex-direction: column; align-items: center; margin: 2px; }
                .bit-idx { font-size: 10px; color: #888; margin-bottom: 2px; }
                .bit-box { 
                    width: 20px; height: 30px; border: 1px solid #999; 
                    background: #FFF; cursor: pointer; font-family: monospace;
                    display: flex; align-items: center; justify-content: center;
                }
                .bit-sep { width: 10px; }
                .sim-interpreters { background: #F4F4F4; padding: 15px; border-radius: 4px; font-family: monospace; }
                .interp-row { margin-bottom: 8px; display: flex; align-items: center; }
                .interp-label { width: 160px; font-weight: bold; color: #555; }
                .interp-val { color: #000; }
            </style>
        `;
    }

    render(state) {
        const raw = state.raw;

        // 1. Update Bit Grid
        for (let i = 0; i < 32; i++) {
            const isSet = (raw >> i) & 1;
            const btn = this.container.querySelector(`.bit-box[data-bit="${i}"]`);
            if (btn) {
                btn.textContent = isSet;
                btn.style.background = isSet ? '#AAF' : '#FFF';
            }
        }

        // 2. Interpretations using DataView
        const buffer = new ArrayBuffer(4);
        const view = new DataView(buffer);
        view.setInt32(0, raw, false); // Big Endian for intuitive reading? Or Little? 
        // Let's use Big Endian for "visual" left-to-right matching with the bit grid

        // Binary
        let binStr = "";
        for (let i = 31; i >= 0; i--) {
            binStr += ((raw >> i) & 1);
            if (i % 8 === 0 && i !== 0) binStr += " ";
        }
        this.container.querySelector('#val-bin').textContent = binStr;

        // Hex
        this.container.querySelector('#val-hex').textContent = "0x" + (raw >>> 0).toString(16).toUpperCase().padStart(8, '0');

        // Unsigned Int
        this.container.querySelector('#val-uint').textContent = (raw >>> 0).toString();

        // Signed Int
        this.container.querySelector('#val-int').textContent = raw.toString();

        // Float
        const f32 = view.getFloat32(0, false); // False = Big Endian
        this.container.querySelector('#val-float').textContent = f32.toPrecision(7);

        // ASCII
        let ascii = "";
        for (let i = 0; i < 4; i++) {
            const byte = (raw >> ((3 - i) * 8)) & 0xFF;
            // Printable range?
            const char = (byte >= 32 && byte <= 126) ? String.fromCharCode(byte) : '.';
            ascii += char;
        }
        this.container.querySelector('#val-ascii').textContent = `"${ascii}"`;

        // Color (RGBA) - Treat 32 bits as R, G, B, A
        const r = (raw >> 24) & 0xFF;
        const g = (raw >> 16) & 0xFF;
        const b = (raw >> 8) & 0xFF;
        const a = (raw) & 0xFF;
        const alphaFloat = a / 255;
        this.container.querySelector('#val-color-box').style.backgroundColor = `rgba(${r},${g},${b},${alphaFloat})`;
        this.container.querySelector('#val-color-text').textContent = `rgba(${r}, ${g}, ${b}, ${alphaFloat.toFixed(2)})`;
    }
}
