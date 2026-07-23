import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { renderButton } from '../components/ui/Button.js';
import { renderCard } from '../components/ui/Card.js';
import { renderProgressBar } from '../components/ui/ProgressBar.js';
import { router } from '../core/router.js';
import { store } from '../core/store.js';
import { progressEngine } from '../engines/progress.engine.js';
import { streakEngine } from '../engines/streak.engine.js';
import { curriculum } from '../data/curriculum.js';

export function renderHomePage() {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    store.updateStreak();
    progressEngine.refresh();
    streakEngine.refresh();
    
    const stats = progressEngine.getStatistics();
    const streakInfo = streakEngine.getStreakInfo();
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const hero = document.createElement('div');
    hero.className = 'hero';
    hero.innerHTML = `
        <h1 class="hero-title">📐 GeoLab</h1>
        <p class="hero-subtitle">Master Mathematics with Interactive Learning</p>
        <div style="margin-top: 1rem;"></div>
    `;
    
    const startBtn = renderButton({ text: 'Start Learning', icon: '🚀', variant: 'primary', onClick: () => router.navigate('/classes') });
    hero.querySelector('div:last-child').appendChild(startBtn);
    
    const statsSection = document.createElement('div');
    statsSection.className = 'stats-grid';
    statsSection.innerHTML = `
        <div class="stat-card">
            <div class="stat-value">${stats.overallProgress}%</div>
            <div class="stat-label">Overall Progress</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${stats.completedLessons}</div>
            <div class="stat-label">Lessons Completed</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${stats.streak}</div>
            <div class="stat-label">Day Streak 🔥</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${stats.totalAchievements}</div>
            <div class="stat-label">Achievements</div>
        </div>
    `;
    
    const continueSection = document.createElement('div');
    continueSection.style.marginBottom = '2rem';
    const continueLearning = progressEngine.getContinueLearning();
    
    if (continueLearning) {
        continueSection.innerHTML = '<h3 style="margin-bottom: 1rem;">Continue Learning</h3>';
        const card = document.createElement('div');
        card.className = 'card card-interactive';
        card.innerHTML = `
            <h4>Class ${continueLearning.classId} - Chapter ${continueLearning.chapterId}</h4>
            <div style="margin-top: 0.5rem;"></div>
        `;
        const progressBar = renderProgressBar({ value: continueLearning.completedSections.length, max: 10, showLabel: true, label: 'Progress' });
        card.querySelector('div:last-child').appendChild(progressBar.container);
        card.addEventListener('click', () => router.navigate(`/lesson/${continueLearning.classId}/${continueLearning.chapterId}/introduction`));
        continueSection.appendChild(card);
    }
    
    const classesSection = document.createElement('div');
    classesSection.innerHTML = '<h3 style="margin-bottom: 1rem;">Select Your Class</h3>';
    
    const grid = document.createElement('div');
    grid.className = 'grid grid-3';
    
    [6, 7, 8, 9, 10].forEach(classId => {
        const card = document.createElement('div');
        card.className = 'class-card';
        card.innerHTML = `
            <div class="class-number">${classId}</div>
            <div class="class-name">Class ${classId}</div>
        `;
        card.addEventListener('click', () => router.navigate(`/class/${classId}`));
        grid.appendChild(card);
    });
    
    classesSection.appendChild(grid);
    
    page.appendChild(hero);
    page.appendChild(statsSection);
    page.appendChild(continueSection);
    page.appendChild(classesSection);
    
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar('GeoLab', false, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/'));
}
