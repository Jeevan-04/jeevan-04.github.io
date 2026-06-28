
export class PageFaultModel {
    constructor() {
        this.reset();
    }

    reset() {
        this.pageSize = 100; // Visual simplicity
        this.virtualPages = 8;
        this.ramFrames = 3;

        // Page Table: VPN -> PFN (-1 if missing)
        this.pageTable = new Array(this.virtualPages).fill(-1);
        // Physical RAM: PFN -> VPN (Who owns this frame?)
        this.ram = new Array(this.ramFrames).fill(null);

        // TLB: Simple cache of { vpn, pfn }
        this.tlb = [];
        this.tlbSize = 2;

        this.history = [];
        this.msg = "Memory is Empty. Access an Address.";
    }

    update(action) {
        if (action && action.type === 'RESET') {
            this.reset();
            return true;
        }
        if (action && action.type === 'ACCESS') {
            this.accessAddress(action.addr);
            return true;
        }
        return false;
    }

    accessAddress(addr) {
        const vpn = Math.floor(addr / this.pageSize);
        const offset = addr % this.pageSize;

        let result = 'HIT';
        let cost = 1;

        // 1. TLB Check
        const tlbHit = this.tlb.find(e => e.vpn === vpn);

        if (tlbHit) {
            this.msg = `Addr ${addr} (VPN ${vpn}) -> TLB HIT -> Frame ${tlbHit.pfn}. Fast.`;
            result = 'TLB_HIT';
        } else {
            // 2. TLB Miss -> Page Table Walk
            let pfn = this.pageTable[vpn];

            if (pfn === -1) {
                // 3. Page Fault (Major/Minor)
                this.msg = `Addr ${addr} (VPN ${vpn}) -> PAGE FAULT. Loading...`;
                result = 'FAULT';
                cost = 100;

                // Evict if full
                pfn = this.allocateFrame(vpn);
            } else {
                this.msg = `Addr ${addr} (VPN ${vpn}) -> TLB MISS -> Table HIT -> Frame ${pfn}.`;
                result = 'TLB_MISS';
                cost = 10;
            }

            // Update TLB
            this.tlb.push({ vpn, pfn });
            if (this.tlb.length > this.tlbSize) this.tlb.shift();
        }

        this.history.unshift({ addr, vpn, result, cost });
        if (this.history.length > 5) this.history.pop();
    }

    allocateFrame(vpn) {
        // Find free
        let pfn = this.ram.findIndex(v => v === null);

        if (pfn === -1) {
            // Evict Random
            pfn = Math.floor(Math.random() * this.ramFrames);
            const oldVpn = this.ram[pfn];
            if (oldVpn !== null) {
                this.pageTable[oldVpn] = -1; // Unmap old
                // Invalidate TLB for old
                this.tlb = this.tlb.filter(e => e.vpn !== oldVpn);
            }
        }

        this.ram[pfn] = vpn;
        this.pageTable[vpn] = pfn;
        return pfn;
    }

    get state() {
        return {
            ram: this.ram,
            tlb: this.tlb,
            msg: this.msg,
            history: this.history
        };
    }
}
