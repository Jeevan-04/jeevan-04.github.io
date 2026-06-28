/*
 * PREFETCH.JS - Model for The Watcher
 *
 * State:
 * - blocks: Array of status (EMPTY, FETCHED, PREFETCHED)
 * - history: Array of last N accesses.
 * - hits: number
 * - misses: number
 * - uselessPrefetches: number
 *
 * Logic:
 * - Simple sequential prefetcher.
 * - If we see access N, N+1... we prefetch N+2, N+3.
 */

export class PrefetchModel {
    constructor() {
        this.TOTAL_BLOCKS = 20;
        this.state = {};
        this.subscribers = [];
        this.reset();
    }

    reset() {
        this.state = {
            blocks: new Array(this.TOTAL_BLOCKS).fill('EMPTY'),
            hits: 0,
            misses: 0,
            prefetches: 0
        };
        this.lastAccess = -1;
        this.streak = 0;
        this.notify();
    }

    step() { }

    access(index) {
        if (index < 0 || index >= this.TOTAL_BLOCKS) return;

        const state = this.state.blocks[index];
        let isHit = false;

        // 1. Resolve Access
        if (state === 'PREFETCHED') {
            this.state.hits++;
            isHit = true;
        } else if (state === 'USER_ACCESSED') {
            this.state.hits++;
            isHit = true;
        } else {
            this.state.misses++;
            isHit = false;
        }

        this.state.blocks[index] = 'USER_ACCESSED';

        // 2. The Watcher Logic (Simple Stream Prefetcher)
        if (this.lastAccess === index - 1) {
            this.streak++;
        } else {
            this.streak = 1; // Reset streak
        }

        this.lastAccess = index;

        // If we see pattern (streak > 1), trigger prefetch
        if (this.streak >= 2) {
            this.triggerPrefetch(index + 1);
            this.triggerPrefetch(index + 2); // Aggressive
        }

        this.notify();
    }

    triggerPrefetch(index) {
        if (index < this.TOTAL_BLOCKS && this.state.blocks[index] === 'EMPTY') {
            this.state.blocks[index] = 'PREFETCHED';
            this.state.prefetches++;
        }
    }

    subscribe(callback) {
        this.subscribers.push(callback);
    }

    notify() {
        this.subscribers.forEach(cb => cb(this));
    }
}
