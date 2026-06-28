/*
 * MESI.JS - Model for Cache Coherence
 *
 * State:
 * - coreA: { state: 'I', value: 0 } (M, E, S, I)
 * - coreB: { state: 'I', value: 0 }
 * - ramValue: 0
 * - busLastAction: string (Description of traffic)
 *
 * Logic:
 * - Simulates the state transitions of the MESI protocol for a single Cache Line (Address X).
 */

export class MesiModel {
    constructor() {
        this.state = {};
        this.subscribers = [];
        this.reset();
    }

    reset() {
        this.state = {
            coreA: { state: 'I', value: 0 },
            coreB: { state: 'I', value: 0 },
            ramValue: 0,
            busAction: "Idle"
        };
        this.notify();
    }

    step() { } // No physics step

    // Actions
    read(coreId) {
        const actor = coreId === 'A' ? this.state.coreA : this.state.coreB;
        const other = coreId === 'A' ? this.state.coreB : this.state.coreA;
        const actorName = `Core ${coreId}`;
        const otherName = coreId === 'A' ? 'Core B' : 'Core A';

        if (actor.state === 'M' || actor.state === 'E' || actor.state === 'S') {
            // Already have it. HIT.
            this.state.busAction = `${actorName} Read Hit. (Local)`;
            this.notify();
            return;
        }

        // It is Invalid. Must fetch.
        // Check other core (Bus Snooping)
        if (other.state === 'M') {
            // Other has Modified data! It must flush.
            this.state.ramValue = other.value; // Writeback
            other.state = 'S'; // Downgrade M -> S
            actor.state = 'S';
            actor.value = this.state.ramValue;
            this.state.busAction = `${otherName} had Modified data! Flush to RAM. Both now Shared.`;
        } else if (other.state === 'E') {
            other.state = 'S'; // E -> S
            actor.state = 'S';
            actor.value = this.state.ramValue;
            this.state.busAction = `${otherName} was Exclusive. Downgraded to Shared.`;
        } else if (other.state === 'S') {
            actor.state = 'S'; // Shared
            actor.value = this.state.ramValue;
            this.state.busAction = `${otherName} was Shared. We join as Shared.`;
        } else {
            // Other is Invalid. We get Exclusive.
            actor.state = 'E';
            actor.value = this.state.ramValue;
            this.state.busAction = `No one else has it. ${actorName} gets Exclusive (E).`;
        }
        this.notify();
    }

    write(coreId) {
        const actor = coreId === 'A' ? this.state.coreA : this.state.coreB;
        const other = coreId === 'A' ? this.state.coreB : this.state.coreA;
        const actorName = `Core ${coreId}`;
        const otherName = coreId === 'A' ? 'Core B' : 'Core A';

        // Writing means we need Modified (M) state.

        if (actor.state === 'M') {
            // Already have it. HIT.
            actor.value++;
            this.state.busAction = `${actorName} Write Hit (Already M). Value++`;
        } else {
            // Need to upgrade.
            // Invalidate other
            if (other.state !== 'I') {
                this.state.busAction = `${actorName} Writes. Invalidating ${otherName}!`;
                other.state = 'I';
            } else {
                this.state.busAction = `${actorName} Writes. Upgrading to M.`;
            }

            actor.state = 'M';
            actor.value++;
        }
        this.notify();
    }

    subscribe(callback) {
        this.subscribers.push(callback);
    }

    notify() {
        this.subscribers.forEach(cb => cb(this));
    }
}
