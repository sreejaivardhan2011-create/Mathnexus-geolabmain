import { store } from '../core/store.js';
import { config } from '../core/config.js';

export class StreakEngine {
    constructor() {
        this.streak = store.state.streak;
    }

    updateStreak() {
        store.updateStreak();
        this.streak = store.state.streak;
    }

    getCurrentStreak() {
        return this.streak.current;
    }

    getLastVisit() {
        return this.streak.lastVisit;
    }

    isStreakActive() {
        if (!this.streak.lastVisit) return false;
        
        const lastVisit = new Date(this.streak.lastVisit);
        const now = new Date();
        const diffHours = (now - lastVisit) / (1000 * 60 * 60);
        
        return diffHours < config.streakResetHours;
    }

    getDaysUntilReset() {
        if (!this.streak.lastVisit) return 0;
        
        const lastVisit = new Date(this.streak.lastVisit);
        const resetTime = new Date(lastVisit.getTime() + config.streakResetHours * 60 * 60 * 1000);
        const now = new Date();
        const diffHours = (resetTime - now) / (1000 * 60 * 60);
        
        return Math.max(0, Math.ceil(diffHours / 24));
    }

    getStreakInfo() {
        return {
            current: this.getCurrentStreak(),
            lastVisit: this.getLastVisit(),
            isActive: this.isStreakActive(),
            daysUntilReset: this.getDaysUntilReset()
        };
    }

    refresh() {
        this.streak = store.state.streak;
    }
}

export const streakEngine = new StreakEngine();
