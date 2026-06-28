
export class ChaosRenderer {
    constructor(containerId) {
        console.log("ChaosRenderer: Initializing...");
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
        const title = this.container.dataset.title || "Lab 29: The Working Set";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="RESET_SMALL">Fits in Cache (N=8)</button>
                    <button class="sim-btn" data-action="RESET_LARGE">Thrashing (N=32)</button>
                    <button class="sim-btn" data-action="STEP">Step (Random Walk)</button>
                </div>
            </div>
            
            <div class="chaos-container" style="padding: 20px; font-family: monospace; border: 1px solid #ddd; background: #fff; display: flex; flex-direction: column; align-items: center;">
                
                <div style="width: 100%; display: flex; justify-content: space-between; margin-bottom: 20px; background: #EEE; padding: 10px; border-radius: 4px;">
                    <div>Graph Size: <span id="ch-size" style="font-weight: bold;">8</span></div>
                    <div>Hit Rate: <span id="ch-rate" style="font-weight: bold; color: blue;">100%</span></div>
                    <div>Avg Latency: <span id="ch-lat" style="font-weight: bold;">0</span></div>
                </div>

                <!-- Cache Visualization -->
                <div style="margin-bottom: 10px; font-weight: bold; font-size: 12px; align-self: flex-start;">CPU CACHE (Size=8):</div>
                <div id="ch-cache" style="
                    display: flex; gap: 5px; margin-bottom: 20px; 
                    padding: 10px; background: #E3F2FD; border: 1px solid #90CAF9; border-radius: 4px;
                    width: 100%; min-height: 40px; box-sizing: border-box; align-items: center;
                ">
                    <!-- Cache items -->
                </div>

                <!-- RAM Cloud -->
                <div style="margin-bottom: 10px; font-weight: bold; font-size: 12px; align-self: flex-start;">MAIN MEMORY (RAM):</div>
                <div id="ch-ram" style="
                    display: flex; gap: 4px; flex-wrap: wrap; 
                    width: 100%; max-width: 400px;
                    margin-bottom: 20px;
                ">
                    <!-- Graph nodes -->
                </div>
                
                <div id="ch-msg" style="text-align: center; color: #666; font-style: italic;">Ready.</div>
                
                <div style="margin-top: 15px; font-size: 11px; color: #888; width: 100%;">
                    * Hit: Node is in Cache. (1 cycle).
                    <br>
                    * Miss: Node must be fetched from RAM. (100 cycles).
                    <br>
                    * When Graph > Cache, Random Access = Collapse.
                </div>
            </div>
        `;
    }

    render(state) {
        const sizeDisp = this.container.querySelector('#ch-size');
        const rateDisp = this.container.querySelector('#ch-rate');
        const latDisp = this.container.querySelector('#ch-lat');
        const cacheViz = this.container.querySelector('#ch-cache');
        const ramViz = this.container.querySelector('#ch-ram');
        const msg = this.container.querySelector('#ch-msg');

        if (!sizeDisp) return;

        sizeDisp.textContent = state.graphSize;

        let rate = 0;
        let avgLat = 0;
        if (state.total > 0) {
            rate = Math.round((state.hits / state.total) * 100);
            avgLat = Math.round(state.cycle / state.total);
        }

        rateDisp.textContent = `${rate}%`;
        rateDisp.style.color = rate > 90 ? 'green' : 'red';

        latDisp.textContent = `${avgLat} cyc`;

        msg.textContent = state.msg;

        // Render Cache
        let cacheHtml = '';
        state.cache.forEach(id => {
            cacheHtml += `<div style="
                width: 30px; height: 30px; 
                background: #C8E6C9; border: 1px solid #4CAF50;
                display: flex; align-items: center; justify-content: center;
                font-size: 11px; border-radius: 4px;
            ">${id}</div>`;
        });
        cacheViz.innerHTML = cacheHtml || '<span style="color:#999; font-size:11px;">(Empty)</span>';

        // Render RAM Cloud
        let ramHtml = '';
        for (let i = 0; i < state.graphSize; i++) {
            const inCache = state.cache.includes(i);
            const isCurrent = (i === state.current);

            let bg = '#EEE'; // Cold
            let border = '#CCC';
            let color = '#AAA';

            if (inCache) {
                bg = '#E8F5E9'; // Warm-ish (it's in cache)
                border = '#A5D6A7';
                color = '#333';
            }

            if (isCurrent) {
                bg = '#FFF9C4'; // Active
                border = '2px solid orange';
                color = '#000';
            }
            else if (inCache && state.mode === 'LARGE') {
                // Highlight cached items in RAM view slightly
                bg = '#C8E6C9';
            }

            ramHtml += `<div style="
                width: 25px; height: 25px; 
                background: ${bg}; border: 1px solid ${border};
                display: flex; align-items: center; justify-content: center;
                font-size: 10px; border-radius: 50%; color: ${color};
            ">${i}</div>`;
        }
        ramViz.innerHTML = ramHtml;
    }
}
