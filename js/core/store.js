import { config } from './config.js';
import { eventBus } from './events.js';

class Store {
    constructor() {
        this.state = {
            user: {
                name: 'Student',
                class: null
            },
            progress: this.loadProgress(),
            achievements: this.loadAchievements(),
            streak: this.loadStreak(),
            bookmarks: this.loadBookmarks(),
            history: this.loadHistory(),
            settings: this.loadSettings()
        };
    }

    loadProgress() {
        try {
            const data = localStorage.getItem(config.storageKeys.progress);
            return data ? JSON.parse(data) : {};
        } catch {
            return {};
        }
    }

    saveProgress() {
        localStorage.setItem(config.storageKeys.progress, JSON.stringify(this.state.progress));
        eventBus.emit('progressUpdated', this.state.progress);
    }

    loadAchievements() {
        try {
            const data = localStorage.getItem(config.storageKeys.achievements);
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    }

    saveAchievements() {
        localStorage.setItem(config.storageKeys.achievements, JSON.stringify(this.state.achievements));
        eventBus.emit('achievementsUpdated', this.state.achievements);
    }

    loadStreak() {
        try {
            const data = localStorage.getItem(config.storageKeys.streak);
            return data ? JSON.parse(data) : { current: 0, lastVisit: null };
        } catch {
            return { current: 0, lastVisit: null };
        }
    }

    saveStreak() {
        localStorage.setItem(config.storageKeys.streak, JSON.stringify(this.state.streak));
        eventBus.emit('streakUpdated', this.state.streak);
    }

    loadBookmarks() {
        try {
            const data = localStorage.getItem(config.storageKeys.bookmarks);
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    }

    saveBookmarks() {
        localStorage.setItem(config.storageKeys.bookmarks, JSON.stringify(this.state.bookmarks));
    }

    loadHistory() {
        try {
            const data = localStorage.getItem(config.storageKeys.history);
            return data ? JSON.parse(data) : [];
        } catch {
            return [];
        }
    }

    saveHistory() {
        localStorage.setItem(config.storageKeys.history, JSON.stringify(this.state.history));
    }

    loadSettings() {
        try {
            const data = localStorage.getItem(config.storageKeys.settings);
            return data ? JSON.parse(data) : {};
        } catch {
            return {};
        }
    }

    saveSettings() {
        localStorage.setItem(config.storageKeys.settings, JSON.stringify(this.state.settings));
    }

    updateLessonProgress(classId, chapterId, sectionId, completed = true) {
        const key = `${classId}-${chapterId}`;
        if (!this.state.progress[key]) {
            this.state.progress[key] = {
                classId,
                chapterId,
                completedSections: [],
                quizScore: null,
                completed: false
            };
        }
        if (completed && !this.state.progress[key].completedSections.includes(sectionId)) {
            this.state.progress[key].completedSections.push(sectionId);
        }
        this.saveProgress();
    }

    updateQuizScore(classId, chapterId, score) {
        const key = `${classId}-${chapterId}`;
        if (!this.state.progress[key]) {
            this.state.progress[key] = {
                classId,
                chapterId,
                completedSections: [],
                quizScore: null,
                completed: false
            };
        }
        this.state.progress[key].quizScore = score;
        this.state.progress[key].completed = score >= config.passingScore;
        this.saveProgress();
    }

    addAchievement(achievementId) {
        if (!this.state.achievements.includes(achievementId)) {
            this.state.achievements.push(achievementId);
            this.saveAchievements();
            return true;
        }
        return false;
    }

    updateStreak() {
        const today = new Date().toDateString();
        const lastVisit = this.state.streak.lastVisit;
        
        if (lastVisit !== today) {
            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);
            
            if (lastVisit === yesterday.toDateString()) {
                this.state.streak.current++;
            } else {
                this.state.streak.current = 1;
            }
            this.state.streak.lastVisit = today;
            this.saveStreak();
        }
    }

    addBookmark(type, id) {
        const bookmark = { type, id, timestamp: Date.now() };
        if (!this.state.bookmarks.some(b => b.type === type && b.id === id)) {
            this.state.bookmarks.push(bookmark);
            this.saveBookmarks();
        }
    }

    removeBookmark(type, id) {
        this.state.bookmarks = this.state.bookmarks.filter(b => !(b.type === type && b.id === id));
        this.saveBookmarks();
    }

    addToHistory(type, id, title) {
        const entry = { type, id, title, timestamp: Date.now() };
        this.state.history = this.state.history.filter(h => !(h.type === type && h.id === id));
        this.state.history.unshift(entry);
        this.state.history = this.state.history.slice(0, 50);
        this.saveHistory();
    }

    resetAll() {
        localStorage.clear();
        this.state.progress = {};
        this.state.achievements = [];
        this.state.streak = { current: 0, lastVisit: null };
        this.state.bookmarks = [];
        this.state.history = [];
        this.state.settings = {};
        eventBus.emit('dataReset');
    }

    exportData() {
        return {
            progress: this.state.progress,
            achievements: this.state.achievements,
            streak: this.state.streak,
            bookmarks: this.state.bookmarks,
            history: this.state.history,
            settings: this.state.settings,
            exportDate: new Date().toISOString()
        };
    }

    importData(data) {
        if (data.progress) this.state.progress = data.progress;
        if (data.achievements) this.state.achievements = data.achievements;
        if (data.streak) this.state.streak = data.streak;
        if (data.bookmarks) this.state.bookmarks = data.bookmarks;
        if (data.history) this.state.history = data.history;
        if (data.settings) this.state.settings = data.settings;
        
        this.saveProgress();
        this.saveAchievements();
        this.saveStreak();
        this.saveBookmarks();
        this.saveHistory();
        this.saveSettings();
        
        eventBus.emit('dataImported');
    }
}

export const store = new Store();
