
export class SchedulerRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;
        this.setupUI();
        this.running = false;
        this.timer = null;
    }

    bindInput(callback) {
        this.callback = callback;

        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'TOGGLE') {
                    this.running = !this.running;
                    e.target.textContent = this.running ? "Pause" : "Play";
                    if (this.running) this.startLoop();
                    else this.stopLoop();
                } else if (action === 'RESET') {
                    this.stopLoop();
                    this.running = false;
                    this.container.querySelector('[data-action="TOGGLE"]').textContent = "Play";
                    this.callback({ type: 'RESET' });
                } else {
                    this.callback({ type: action });
                }
            });
        });
    }

    startLoop() {
        if (this.timer) return;
        this.timer = setInterval(() => {
            if (this.callback) this.callback({ type: 'TICK' });
        }, 50); // fast ticks
    }

    stopLoop() {
        if (this.timer) clearInterval(this.timer);
        this.timer = null;
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 31: Scheduler";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="TOGGLE">Play</button>
                    <button class="sim-btn" data-action="TICK">Step</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div style="padding: 15px; background: #fff; border: 1px solid #ddd; text-align: center;">
                
                <!-- CPU Core -->
                <div id="sched-cpu" style="
                    width: 60px; height: 60px; border-radius: 50%; background: #ddd; 
                    border: 4px solid #999; margin: 0 auto 20px auto;
                    display: flex; align-items: center; justify-content: center;
                    font-weight: bold; color: #555; font-size: 12px; transition: all 0.2s;
                ">CORE 0</div>

                <!-- Threads -->
                <div id="sched-threads" style="display: flex; flex-direction: column; gap: 10px;">
                    <!-- Injected -->
                </div>

                <div id="sched-msg" style="margin-top: 15px; font-style: italic; color: #666; min-height: 20px;">Ready.</div>
            </div>
        `;
    }

    render(state) {
        const threadsEl = this.container.querySelector('#sched-threads');
        const cpuEl = this.container.querySelector('#sched-cpu');
        const msgEl = this.container.querySelector('#sched-msg');

        if (!threadsEl) return;
        msgEl.textContent = state.msg;

        // Render Threads
        threadsEl.innerHTML = state.threads.map(t => {
            const isActive = (t.state === 'RUNNING');
            const opacity = isActive ? 1.0 : 0.5;
            const border = isActive ? `2px solid #000` : `1px solid #ccc`;

            return `
                <div style="
                    display: flex; align-items: center; gap: 10px; padding: 5px;
                    border: ${border}; background: #f9f9f9; opacity: ${opacity};
                ">
                    <div style="
                        width: 20px; height: 20px; background: ${t.color}; border-radius: 50%;
                        font-size: 10px; display: flex; align-items: center; justify-content: center; color: #fff;
                    ">${t.id}</div>
                    <div style="flex: 1; height: 10px; background: #eee; border-radius: 5px; overflow: hidden;">
                        <div style="width: ${t.progress}%; height: 100%; background: ${t.color};"></div>
                    </div>
                </div>
            `;
        }).join('');

        // Update CPU
        if (state.isSwitching) {
            cpuEl.style.borderColor = '#F44336';
            cpuEl.style.background = '#FFCDD2';
            cpuEl.textContent = "SWITCH";
            cpuEl.style.color = '#B71C1C';
        } else {
            const activeT = state.threads[state.activeIdx];
            cpuEl.style.borderColor = activeT.color;
            cpuEl.style.background = '#fff';
            cpuEl.textContent = activeT.id;
            cpuEl.style.color = activeT.color;
        }
    }
}
