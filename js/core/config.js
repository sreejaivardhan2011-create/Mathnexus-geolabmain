export const config = {
    appName: 'GeoLab',
    version: '1.0.0',
    storageKeys: {
        theme: 'geolab_theme',
        progress: 'geolab_progress',
        achievements: 'geolab_achievements',
        streak: 'geolab_streak',
        bookmarks: 'geolab_bookmarks',
        history: 'geolab_history',
        settings: 'geolab_settings'
    },
    routes: {
        home: '/',
        classSelection: '/classes',
        classDashboard: '/class/:classId',
        lesson: '/lesson/:classId/:chapterId/:sectionId',
        formulaBoard: '/formulas',
        lab: '/lab/:classId/:chapterId',
        quiz: '/quiz/:classId/:chapterId',
        progress: '/progress',
        achievements: '/achievements',
        settings: '/settings',
        about: '/about'
    },
    themes: ['light', 'dark', 'glass'],
    defaultTheme: 'light',
    classes: [6, 7, 8, 9, 10],
    quizQuestionsPerChapter: 20,
    passingScore: 60,
    streakResetHours: 24
};
