import { store } from '../core/store.js';
import { soundManager } from '../utils/sound.js';
import { showToast } from '../components/ui/Toast.js';

export const achievements = [
    { id: 'first_lesson', name: 'First Steps', description: 'Complete your first lesson', icon: '🎯' },
    { id: 'lesson_master', name: 'Lesson Master', description: 'Complete 10 lessons', icon: '📚' },
    { id: 'quiz_master', name: 'Quiz Master', description: 'Score 100% on a quiz', icon: '🏆' },
    { id: 'perfect_score', name: 'Perfect Score', description: 'Get a perfect quiz score', icon: '⭐' },
    { id: 'streak_3', name: '3 Day Streak', description: 'Study for 3 days in a row', icon: '🔥' },
    { id: 'streak_7', name: 'Week Warrior', description: 'Study for 7 days in a row', icon: '💪' },
    { id: 'streak_30', name: 'Monthly Master', description: 'Study for 30 days in a row', icon: '👑' },
    { id: 'explorer', name: 'Explorer', description: 'Visit all class pages', icon: '🗺️' },
    { id: 'formula_expert', name: 'Formula Expert', description: 'View 50 formulas', icon: '📐' },
    { id: 'geometry_master', name: 'Geometry Master', description: 'Complete 5 geometry labs', icon: '📏' },
    { id: 'class_6_complete', name: 'Class 6 Complete', description: 'Complete all Class 6 chapters', icon: '6️⃣' },
    { id: 'class_7_complete', name: 'Class 7 Complete', description: 'Complete all Class 7 chapters', icon: '7️⃣' },
    { id: 'class_8_complete', name: 'Class 8 Complete', description: 'Complete all Class 8 chapters', icon: '8️⃣' },
    { id: 'class_9_complete', name: 'Class 9 Complete', description: 'Complete all Class 9 chapters', icon: '9️⃣' },
    { id: 'class_10_complete', name: 'Class 10 Complete', description: 'Complete all Class 10 chapters', icon: '🔟' },
    { id: 'bookmark_lover', name: 'Bookmark Lover', description: 'Bookmark 10 items', icon: '🔖' },
    { id: 'night_owl', name: 'Night Owl', description: 'Study after 10 PM', icon: '🦉' },
    { id: 'early_bird', name: 'Early Bird', description: 'Study before 8 AM', icon: '🐦' },
    { id: 'dedicated_student', name: 'Dedicated Student', description: 'Study for 100 days total', icon: '🎓' }
];

export class AchievementEngine {
    constructor() {
        this.achievements = achievements;
    }

    getAll() {
        return this.achievements;
    }

    getById(id) {
        return this.achievements.find(a => a.id === id);
    }

    getUnlocked() {
        return this.achievements.filter(a => store.state.achievements.includes(a.id));
    }

    getLocked() {
        return this.achievements.filter(a => !store.state.achievements.includes(a.id));
    }

    unlock(id) {
        if (!store.state.achievements.includes(id)) {
            const added = store.addAchievement(id);
            if (added) {
                const achievement = this.getById(id);
                soundManager.playAchievement();
                showToast({
                    message: `Achievement Unlocked: ${achievement.name}! ${achievement.icon}`,
                    type: 'success',
                    duration: 5000
                });
                return true;
            }
        }
        return false;
    }

    checkAchievements() {
        const stats = store.state;
        
        if (this.getUnlocked().length === 0 && Object.keys(stats.progress).length > 0) {
            this.unlock('first_lesson');
        }
        
        const completedLessons = Object.values(stats.progress).filter(p => p.completed).length;
        if (completedLessons >= 10) {
            this.unlock('lesson_master');
        }
        
        if (stats.streak.current >= 3) {
            this.unlock('streak_3');
        }
        if (stats.streak.current >= 7) {
            this.unlock('streak_7');
        }
        if (stats.streak.current >= 30) {
            this.unlock('streak_30');
        }
        
        if (stats.bookmarks.length >= 10) {
            this.unlock('bookmark_lover');
        }
        
        const hour = new Date().getHours();
        if (hour >= 22) {
            this.unlock('night_owl');
        }
        if (hour < 8) {
            this.unlock('early_bird');
        }
        
        const totalDays = stats.streak.current;
        if (totalDays >= 100) {
            this.unlock('dedicated_student');
        }
        
        for (const classId of [6, 7, 8, 9, 10]) {
            const classChapters = Object.values(stats.progress).filter(p => p.classId === classId);
            if (classChapters.length > 0 && classChapters.every(p => p.completed)) {
                this.unlock(`class_${classId}_complete`);
            }
        }
    }

    getProgress() {
        return {
            unlocked: this.getUnlocked().length,
            total: this.achievements.length,
            percentage: Math.round((this.getUnlocked().length / this.achievements.length) * 100)
        };
    }
}

export const achievementEngine = new AchievementEngine();
