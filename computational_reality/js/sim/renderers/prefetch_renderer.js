/*
 * PREFETCH_RENDERER.JS
 * Visualization:
 * - A 1D strip of blocks.
 * - Visualizes the "Frontier" of the prefetcher.
 */

export class PrefetchRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.model = null;
        this.initializeDOM();
    }

    initializeDOM() {
        this.container.innerHTML = `
            <div class="prefetch-sim">
                <div class="sim-header"><span class="sim-title">Lab 12: The Prediction</span></div>
                <div class="prefetch-controls">
                    <button class="btn btn-primary" id="btn-seq">Scan Array (0, 1, 2...)</button>
                    <button class="btn btn-danger" id="btn-rand">Random Access</button>
                    <button class="btn btn-secondary" id="btn-reset">Reset</button>
                </div>
                <div class="prefetch-strip" id="strip-container">
                    <!-- Generated Blocks -->
                </div>
                <div class="metrics-display">
                    <div class="metric">
                        <span class="label">Hits (Fast):</span>
                        <span class="value" id="hits-val" style="color: #00FF00">0</span>
                    </div>
                    <div class="metric">
                        <span class="label">Misses (Slow):</span>
                        <span class="value" id="miss-val" style="color: #FF0055">0</span>
                    </div>
                     <div class="metric">
                        <span class="label">Prefetched:</span>
                        <span class="value" id="pre-val" style="color: #00AAFF">0</span>
                    </div>
                </div>
                <div class="sim-caption" style="margin-top: 10px; font-size: 12px; color: #888;">
                    Blue = Prefetched (Waiting for you) | Green = Hit | Red = Miss (User had to wait)
                </div>
            </div>
        `;

        const strip = this.container.querySelector('#strip-container');
        for (let i = 0; i < 20; i++) {
            let block = document.createElement('div');
            block.className = 'mem-block';
            block.dataset.idx = i;
            block.innerText = i;
            strip.appendChild(block);
        }

        // Bind events
        this.container.querySelector('#btn-seq').onclick = () => {
            window.sim.input(this.container.id, { type: 'PATTERN_SEQ' });
        };
        this.container.querySelector('#btn-rand').onclick = () => {
            window.sim.input(this.container.id, { type: 'PATTERN_RAND' });
        };
        this.container.querySelector('#btn-reset').onclick = () => {
            window.sim.input(this.container.id, { type: 'RESET' });
        };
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

        bindBtn('#btn-seq', { type: 'PATTERN_SEQ' });
        bindBtn('#btn-rand', { type: 'PATTERN_RAND' });
        bindBtn('#btn-reset', { type: 'RESET' });
    }

    render(model) {
        const blocks = this.container.querySelectorAll('.mem-block');

        blocks.forEach((b, i) => {
            b.className = 'mem-block'; // Reset
            const state = model.blocks[i];

            if (state === 'USER_ACCESSED') {
                // Was it a hit? We don't store per-block hit state in model easily for render
                // But we can infer: if it WAS prefetched before turned accessed...
                // Actually model just overwrites state. 
                // Let's just use Green for Accessed. The user sees the animation.
                b.classList.add('accessed');
            } else if (state === 'PREFETCHED') {
                b.classList.add('prefetched');
            }
        });

        this.container.querySelector('#hits-val').innerText = model.hits;
        this.container.querySelector('#miss-val').innerText = model.misses;
        this.container.querySelector('#pre-val').innerText = model.prefetches;
    }
}
