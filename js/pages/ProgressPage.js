import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { renderProgressBar } from '../components/ui/ProgressBar.js';
import { router } from '../core/router.js';
import { progressEngine } from '../engines/progress.engine.js';
import { store } from '../core/store.js';
import { curriculum } from '../data/curriculum.js';

export function renderProgressPage() {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    progressEngine.refresh();
    const stats = progressEngine.getStatistics();
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader('Your Progress', 'Track your learning journey');
    page.appendChild(header);
    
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
            <div class="stat-value">${stats.averageQuizScore}%</div>
            <div class="stat-label">Average Quiz Score</div>
        </div>
        <div class="stat-card">
            <div class="stat-value">${stats.streak}</div>
            <div class="stat-label">Current Streak 🔥</div>
        </div>
    `;
    page.appendChild(statsSection);
    
    const classProgressSection = document.createElement('div');
    classProgressSection.innerHTML = '<h3 style="margin-bottom: 1rem;">Class Progress</h3>';
    
    [6, 7, 8, 9, 10].forEach(classId => {
        const progress = progressEngine.getClassProgress(classId);
        const card = document.createElement('div');
        card.className = 'card';
        card.style.marginBottom = '1rem';
        card.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                <strong>Class ${classId}</strong>
                <span>${progress}%</span>
            </div>
            ${renderProgressBar({ value: progress, max: 100, showLabel: false }).container.outerHTML}
        `;
        classProgressSection.appendChild(card);
    });
    
    page.appendChild(classProgressSection);
    
    const recentSection = document.createElement('div');
    recentSection.innerHTML = '<h3 style="margin-bottom: 1rem;">Recent Activity</h3>';
    
    const recentActivity = progressEngine.getRecentActivity(5);
    if (recentActivity.length > 0) {
        const list = document.createElement('div');
        list.className = 'chapter-list';
        
        recentActivity.forEach(activity => {
            const item = document.createElement('div');
            item.className = 'chapter-item';
            item.innerHTML = `
                <div class="chapter-info">
                    <div class="chapter-title">${activity.title}</div>
                    <div class="chapter-meta">${new Date(activity.timestamp).toLocaleDateString()}</div>
                </div>
            `;
            list.appendChild(item);
        });
        
        recentSection.appendChild(list);
    } else {
        recentSection.innerHTML += '<p>No recent activity</p>';
    }
    
    page.appendChild(recentSection);
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar('Progress', true, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/progress'));
}
