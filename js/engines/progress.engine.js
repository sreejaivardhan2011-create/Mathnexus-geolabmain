import { store } from '../core/store.js';

export class ProgressEngine {
    constructor() {
        this.progressData = store.state.progress;
    }

    getOverallProgress() {
        const totalChapters = Object.keys(this.progressData).length;
        if (totalChapters === 0) return 0;
        
        const completedChapters = Object.values(this.progressData).filter(p => p.completed).length;
        return Math.round((completedChapters / totalChapters) * 100);
    }

    getClassProgress(classId) {
        const classChapters = Object.values(this.progressData).filter(p => p.classId === classId);
        if (classChapters.length === 0) return 0;
        
        const completed = classChapters.filter(p => p.completed).length;
        return Math.round((completed / classChapters.length) * 100);
    }

    getChapterProgress(classId, chapterId) {
        const key = `${classId}-${chapterId}`;
        const chapter = this.progressData[key];
        if (!chapter) return 0;
        
        const totalSections = 10;
        const completed = chapter.completedSections.length;
        return Math.round((completed / totalSections) * 100);
    }

    getCompletedLessons() {
        return Object.values(this.progressData).filter(p => p.completed).length;
    }

    getCompletedChapters() {
        return Object.values(this.progressData).filter(p => p.completed).length;
    }

    getQuizScores() {
        return Object.values(this.progressData)
            .filter(p => p.quizScore !== null)
            .map(p => p.quizScore);
    }

    getAverageQuizScore() {
        const scores = this.getQuizScores();
        if (scores.length === 0) return 0;
        return Math.round(scores.reduce((a, b) => a + b, 0) / scores.length);
    }

    getRecentActivity(limit = 5) {
        return store.state.history.slice(0, limit);
    }

    getContinueLearning() {
        const incomplete = Object.values(this.progressData)
            .filter(p => !p.completed)
            .sort((a, b) => b.completedSections.length - a.completedSections.length);
        
        return incomplete[0] || null;
    }

    getStatistics() {
        return {
            overallProgress: this.getOverallProgress(),
            completedLessons: this.getCompletedLessons(),
            completedChapters: this.getCompletedChapters(),
            averageQuizScore: this.getAverageQuizScore(),
            streak: store.state.streak.current,
            totalAchievements: store.state.achievements.length
        };
    }

    refresh() {
        this.progressData = store.state.progress;
    }
}

export const progressEngine = new ProgressEngine();
