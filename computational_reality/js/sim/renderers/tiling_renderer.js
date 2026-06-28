
export class TilingRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.callbackFunc = callback; // Save for replay

        this.container.querySelector('[data-action="NAIVE"]').addEventListener('click', () => {
            this.play('RUN_NAIVE');
        });

        this.container.querySelector('[data-action="TILED"]').addEventListener('click', () => {
            this.play('RUN_TILED');
        });
    }

    play(type) {
        this.callbackFunc({ type }); // Run model (instant)
        // Then animate from state history
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 40: Cache Blocking";

        // Grid generation
        let gridHtml = '';
        for (let i = 0; i < 256; i++) {
            gridHtml += `<div class="mtx-cell" id="mtx-${i}" style="background: #eee;"></div>`;
        }

        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
            </div>
            
            <div style="padding: 15px; background: #fff; border: 1px solid #ddd;">
                
                <div style="display: flex; gap: 10px; margin-bottom: 10px;">
                    <button class="sim-btn" data-action="NAIVE">Run Naive (Col-Major)</button>
                    <button class="sim-btn" data-action="TILED">Run BLAS (Tiled)</button>
                </div>

                <div style="display: flex; gap: 20px;">
                    <!-- Grid -->
                    <div style="display: grid; grid-template-columns: repeat(16, 12px); gap: 1px; border: 1px solid #999; padding: 2px; background: #fff;">
                        ${gridHtml}
                    </div>

                    <!-- Stats -->
                    <div style="flex: 1; padding: 10px; border: 1px solid #eee;">
                         <div class="box-label">Cache Efficiency</div>
                         <div style="font-size: 24px; font-weight: bold; color: #333;" id="tile-rate">-</div>
                         <div style="font-size: 10px; color: #666; margin-top: 5px;">Hit Rate %</div>
                         
                         <div id="tile-status" style="margin-top: 20px; font-size: 12px; font-weight: bold;"></div>
                    </div>
                </div>

            </div>
            <style>
                .mtx-cell { width: 12px; height: 12px; }
            </style>
        `;
    }

    render(state) {
        if (!state.history || state.history.length === 0) return;

        // Animate!
        const cells = this.container.querySelectorAll('.mtx-cell');
        const rateEl = this.container.querySelector('#tile-rate');
        const statusEl = this.container.querySelector('#tile-status');

        // Reset grid
        cells.forEach(c => c.style.background = '#eee');
        statusEl.textContent = state.msg;

        // Calculate final rate
        const total = state.hits + state.misses;
        const rate = total > 0 ? Math.round((state.hits / total) * 100) : 0;
        rateEl.textContent = `${rate}%`;
        if (total > 0 && rate < 20) rateEl.style.color = 'red';
        if (total > 0 && rate > 60) rateEl.style.color = 'green';

        // Simple animation loop (fast forward)
        // Better: Just apply final colors for now to save complexity, 
        // OR animate quickly. Let's animate quickly.

        let i = 0;
        const speed = 2; // skips per frame

        // Clear previous interval if any? (Too complex for simple renderer structure without state)
        // Let's just show end state + color pattern

        // Visualization: Red = Miss, Green = Hit.
        state.history.forEach(step => {
            const idx = step.r * 16 + step.c;
            const el = document.getElementById(`mtx-${idx}`);
            if (el) {
                el.style.backgroundColor = step.hit ? '#4CAF50' : '#F44336'; // Green hit, Red miss
            }
        });
    }
}
