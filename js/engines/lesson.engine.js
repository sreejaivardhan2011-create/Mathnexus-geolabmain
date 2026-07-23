import { store } from '../core/store.js';

export class LessonEngine {
    constructor() {
        this.currentLesson = null;
        this.currentSection = 0;
    }

    loadLesson(classId, chapterId) {
        const key = `${classId}-${chapterId}`;
        this.currentLesson = store.state.progress[key] || {
            classId,
            chapterId,
            completedSections: [],
            quizScore: null,
            completed: false
        };
        return this.currentLesson;
    }

    markSectionComplete(sectionId) {
        if (this.currentLesson && !this.currentLesson.completedSections.includes(sectionId)) {
            this.currentLesson.completedSections.push(sectionId);
            store.updateLessonProgress(
                this.currentLesson.classId,
                this.currentLesson.chapterId,
                sectionId
            );
            return true;
        }
        return false;
    }

    getProgress() {
        if (!this.currentLesson) return 0;
        const totalSections = 10;
        const completed = this.currentLesson.completedSections.length;
        return Math.round((completed / totalSections) * 100);
    }

    isSectionComplete(sectionId) {
        return this.currentLesson?.completedSections.includes(sectionId) || false;
    }

    isLessonComplete() {
        return this.currentLesson?.completed || false;
    }

    reset() {
        this.currentLesson = null;
        this.currentSection = 0;
    }
}

export const lessonEngine = new LessonEngine();
