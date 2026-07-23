import { router } from './core/router.js';
import { themeManager } from './core/theme.js';
import { store } from './core/store.js';
import { renderHomePage } from './pages/HomePage.js';
import { renderClassSelection } from './pages/ClassSelection.js';
import { renderClassDashboard } from './pages/ClassDashboard.js';
import { renderLessonPage } from './pages/LessonPage.js';
import { renderFormulaBoardPage } from './pages/FormulaBoardPage.js';
import { renderLabPage } from './pages/LabPage.js';
import { renderQuizPage } from './pages/QuizPage.js';
import { renderProgressPage } from './pages/ProgressPage.js';
import { renderAchievementsPage } from './pages/AchievementsPage.js';
import { renderSettingsPage } from './pages/SettingsPage.js';
import { renderAboutPage } from './pages/AboutPage.js';

function initApp() {
    const loadingScreen = document.getElementById('loading-screen');
    const mainContent = document.getElementById('main-content');
    
    router.addRoute('/', renderHomePage);
    router.addRoute('/classes', renderClassSelection);
    router.addRoute('/class/:classId', renderClassDashboard);
    router.addRoute('/lesson/:classId/:chapterId/:sectionId', renderLessonPage);
    router.addRoute('/formulas', renderFormulaBoardPage);
    router.addRoute('/lab/:classId/:chapterId', renderLabPage);
    router.addRoute('/quiz/:classId/:chapterId', renderQuizPage);
    router.addRoute('/progress', renderProgressPage);
    router.addRoute('/achievements', renderAchievementsPage);
    router.addRoute('/settings', renderSettingsPage);
    router.addRoute('/about', renderAboutPage);
    
    router.init();
    
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        mainContent.classList.remove('hidden');
        document.getElementById('page-container').classList.add('animate-fade-in');
    }, 500);
    
    window.addEventListener('popstate', () => {
        const currentRoute = router.getCurrentRoute();
        if (currentRoute) {
            const handler = router.routes[currentRoute.pattern];
            if (handler) {
                handler(currentRoute.params);
            }
        }
    }, { passive: true });
    
    store.updateStreak();
}

document.addEventListener('DOMContentLoaded', initApp, { once: true });