export const achievementData = [
    {
        id: 'first_lesson',
        name: 'First Steps',
        description: 'Complete your first lesson',
        icon: '🎯',
        condition: (progress) => Object.keys(progress).length >= 1
    },
    {
        id: 'lesson_master',
        name: 'Lesson Master',
        description: 'Complete 10 lessons',
        icon: '📚',
        condition: (progress) => Object.values(progress).filter(p => p.completed).length >= 10
    },
    {
        id: 'quiz_master',
        name: 'Quiz Master',
        description: 'Score 100% on a quiz',
        icon: '🏆',
        condition: (progress) => Object.values(progress).some(p => p.quizScore === 100)
    },
    {
        id: 'perfect_score',
        name: 'Perfect Score',
        description: 'Get a perfect quiz score',
        icon: '⭐',
        condition: (progress) => Object.values(progress).some(p => p.quizScore === 100)
    },
    {
        id: 'streak_3',
        name: '3 Day Streak',
        description: 'Study for 3 days in a row',
        icon: '🔥',
        condition: (progress, streak) => streak.current >= 3
    },
    {
        id: 'streak_7',
        name: 'Week Warrior',
        description: 'Study for 7 days in a row',
        icon: '💪',
        condition: (progress, streak) => streak.current >= 7
    },
    {
        id: 'streak_30',
        name: 'Monthly Master',
        description: 'Study for 30 days in a row',
        icon: '👑',
        condition: (progress, streak) => streak.current >= 30
    },
    {
        id: 'explorer',
        name: 'Explorer',
        description: 'Visit all class pages',
        icon: '🗺️',
        condition: (progress) => [6, 7, 8, 9, 10].every(classId => 
            Object.values(progress).some(p => p.classId === classId)
        )
    },
    {
        id: 'formula_expert',
        name: 'Formula Expert',
        description: 'View 50 formulas',
        icon: '📐',
        condition: (progress, streak, history) => history.filter(h => h.type === 'formula').length >= 50
    },
    {
        id: 'geometry_master',
        name: 'Geometry Master',
        description: 'Complete 5 geometry labs',
        icon: '📏',
        condition: (progress) => Object.values(progress).filter(p => p.completedSections.length >= 10).length >= 5
    },
    {
        id: 'class_6_complete',
        name: 'Class 6 Complete',
        description: 'Complete all Class 6 chapters',
        icon: '6️⃣',
        condition: (progress) => {
            const class6Chapters = Object.values(progress).filter(p => p.classId === 6);
            return class6Chapters.length >= 5 && class6Chapters.every(p => p.completed);
        }
    },
    {
        id: 'class_7_complete',
        name: 'Class 7 Complete',
        description: 'Complete all Class 7 chapters',
        icon: '7️⃣',
        condition: (progress) => {
            const class7Chapters = Object.values(progress).filter(p => p.classId === 7);
            return class7Chapters.length >= 5 && class7Chapters.every(p => p.completed);
        }
    },
    {
        id: 'class_8_complete',
        name: 'Class 8 Complete',
        description: 'Complete all Class 8 chapters',
        icon: '8️⃣',
        condition: (progress) => {
            const class8Chapters = Object.values(progress).filter(p => p.classId === 8);
            return class8Chapters.length >= 4 && class8Chapters.every(p => p.completed);
        }
    },
    {
        id: 'class_9_complete',
        name: 'Class 9 Complete',
        description: 'Complete all Class 9 chapters',
        icon: '9️⃣',
        condition: (progress) => {
            const class9Chapters = Object.values(progress).filter(p => p.classId === 9);
            return class9Chapters.length >= 7 && class9Chapters.every(p => p.completed);
        }
    },
    {
        id: 'class_10_complete',
        name: 'Class 10 Complete',
        description: 'Complete all Class 10 chapters',
        icon: '🔟',
        condition: (progress) => {
            const class10Chapters = Object.values(progress).filter(p => p.classId === 10);
            return class10Chapters.length >= 7 && class10Chapters.every(p => p.completed);
        }
    },
    {
        id: 'bookmark_lover',
        name: 'Bookmark Lover',
        description: 'Bookmark 10 items',
        icon: '🔖',
        condition: (progress, streak, history, bookmarks) => bookmarks.length >= 10
    },
    {
        id: 'night_owl',
        name: 'Night Owl',
        description: 'Study after 10 PM',
        icon: '🦉',
        condition: () => new Date().getHours() >= 22
    },
    {
        id: 'early_bird',
        name: 'Early Bird',
        description: 'Study before 8 AM',
        icon: '🐦',
        condition: () => new Date().getHours() < 8
    },
    {
        id: 'dedicated_student',
        name: 'Dedicated Student',
        description: 'Study for 100 days total',
        icon: '🎓',
        condition: (progress, streak) => streak.current >= 100
    }
];
