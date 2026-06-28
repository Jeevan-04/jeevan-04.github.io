/*
 * HIERARCHY.JS - Model for The Ladder
 *
 * State:
 * - selectedLevel: 'reg', 'l1', 'l2', 'ram', 'disk'
 *
 * Logic:
 * - Just holds the current selection to drive the renderer.
 */

export class HierarchyModel {
    constructor() {
        this.state = {
            selectedLevel: 'reg'
        };
        this.subscribers = [];
    }

    reset() {
        this.state.selectedLevel = 'reg';
        this.notify();
    }

    step() {
        // No physics to step here, it's a visualization state
    }

    selectLevel(level) {
        console.log(`HierarchyModel: Setting level to ${level}`);
        this.state.selectedLevel = level;
        this.notify();
    }

    subscribe(callback) {
        this.subscribers.push(callback);
    }

    notify() {
        this.subscribers.forEach(cb => cb(this));
    }
}
