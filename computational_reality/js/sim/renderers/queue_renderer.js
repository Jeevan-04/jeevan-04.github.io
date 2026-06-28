
export class QueueRenderer {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.setupUI();
    }

    bindInput(callback) {
        this.callback = callback;
        this.container.querySelectorAll('.sim-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const action = e.target.dataset.action;
                if (action === 'ENQUEUE') {
                    const val = Math.floor(Math.random() * 100);
                    this.callback({ type: 'ENQUEUE', value: val });
                } else if (action === 'DEQUEUE') {
                    this.callback({ type: 'DEQUEUE' });
                } else if (action === 'RESET') {
                    this.callback({ type: 'RESET' });
                }
            });
        });
    }

    setupUI() {
        const title = this.container.dataset.title || "Lab 16: Ring Buffer";
        this.container.innerHTML = `
            <div class="sim-header">
                <span class="sim-title">${title}</span>
                <div class="sim-controls">
                    <button class="sim-btn" data-action="ENQUEUE">Enqueue (Prod)</button>
                    <button class="sim-btn" data-action="DEQUEUE">Dequeue (Cons)</button>
                    <button class="sim-btn" data-action="RESET">Reset</button>
                </div>
            </div>
            
            <div class="queue-container" style="padding: 20px; display: flex; flex-direction: column; align-items: center;">
                
                <!-- Coherence Status -->
                <div id="coherence-alert" style="margin-bottom: 20px; padding: 10px 20px; border-radius: 4px; font-family: monospace; font-weight: bold; background: #EEE; color: #888; border: 1px solid #CCC; min-width: 300px; text-align: center;">
                    STATUS: COHERENT
                </div>

                <!-- Queue Strip -->
                <div class="ring-strip" style="display: flex; gap: 2px; position: relative; margin-top: 20px;">
                    <!-- Slots injected here -->
                </div>

                <!-- Legend -->
                <div style="margin-top: 30px; font-size: 11px; color: #666; display: flex; gap: 20px;">
                    <span style="display: flex; align-items: center;"><span style="width: 10px; height: 10px; background: #4ADE80; margin-right: 5px;"></span> Head (Write)</span>
                    <span style="display: flex; align-items: center;"><span style="width: 10px; height: 10px; background: #60A5FA; margin-right: 5px;"></span> Tail (Read)</span>
                    <span style="display: flex; align-items: center;"><span style="width: 10px; height: 10px; border: 1px dashed #F87171; margin-right: 5px;"></span> Cache Line Bound</span>
                </div>
            </div>
        `;
    }

    render(state) {
        const strip = this.container.querySelector('.ring-strip');
        const alert = this.container.querySelector('#coherence-alert');

        // Render Slots
        let html = '';
        state.buffer.forEach((val, i) => {
            const isHead = (i === state.head);
            const isTail = (i === state.tail);
            const isFilled = (val !== null);

            // Determine Cache Line Boundary (every 8 slots)
            const isLineStart = (i % 8 === 0);
            const isLineEnd = (i % 8 === 7);

            let bg = '#F3F4F6';
            if (isFilled) bg = '#E5E7EB';

            let border = '1px solid #D1D5DB';
            if (isHead) border = '2px solid #4ADE80'; // Green
            if (isTail) border = '2px solid #60A5FA'; // Blue
            if (isHead && isTail) border = '2px dashed #A855F7'; // Collision

            // Visual separation for cache lines
            let marginStyle = '';
            if (isLineStart && i !== 0) marginStyle = 'margin-left: 10px;';

            html += `
                <div class="queue-slot" style="
                    width: 30px; height: 40px; 
                    background: ${bg}; 
                    border: ${border};
                    display: flex; align-items: center; justify-content: center;
                    font-family: monospace; font-size: 12px;
                    position: relative;
                    ${marginStyle}
                ">
                    ${val !== null ? val : ''}
                    
                    ${isHead ? '<div style="position: absolute; top: -18px; color: #4ADE80; font-size: 10px; font-weight: bold;">H</div>' : ''}
                    ${isTail ? '<div style="position: absolute; bottom: -18px; color: #60A5FA; font-size: 10px; font-weight: bold;">T</div>' : ''}
                </div>
            `;
        });
        strip.innerHTML = html;

        // Update Alert
        if (state.falseSharing) {
            alert.style.background = '#FEE2E2';
            alert.style.color = '#DC2626';
            alert.style.borderColor = '#DC2626';
            alert.innerHTML = "⚠️ FALSE SHARING DETECTED!<br><span style='font-size: 10px; font-weight: normal; color: #7F1D1D;'>Producer & Consumer are fighting over the same Cache Line. Logic is safe, but Performance is dead.</span>";
        } else {
            alert.style.background = '#ECFDF5';
            alert.style.color = '#047857';
            alert.style.borderColor = '#047857';
            alert.innerHTML = "STATUS: COHERENT<br><span style='font-size: 10px; font-weight: normal; color: #065F46;'>Head & Tail are far apart. Ops are independent.</span>";
        }
    }
}
