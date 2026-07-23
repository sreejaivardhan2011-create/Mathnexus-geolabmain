import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { renderProgressBar } from '../components/ui/ProgressBar.js';
import { router } from '../core/router.js';
import { achievementEngine } from '../engines/achievement.engine.js';
import { store } from '../core/store.js';

export function renderAchievementsPage() {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    achievementEngine.checkAchievements();
    
    const unlocked = achievementEngine.getUnlocked();
    const locked = achievementEngine.getLocked();
    const progress = achievementEngine.getProgress();
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader('Achievements', `${progress.unlocked}/${progress.total} Unlocked`);
    page.appendChild(header);
    
    const progressSection = document.createElement('div');
    progressSection.style.marginBottom = '2rem';
    progressSection.innerHTML = `
        ${renderProgressBar({ value: progress.unlocked, max: progress.total, showLabel: true, label: `${progress.percentage}% Complete` }).container.outerHTML}
    `;
    page.appendChild(progressSection);
    
    if (unlocked.length > 0) {
        const unlockedSection = document.createElement('div');
        unlockedSection.innerHTML = '<h3 style="margin-bottom: 1rem;">Unlocked Achievements</h3>';
        
        const grid = document.createElement('div');
        grid.className = 'achievement-grid';
        
        unlocked.forEach(achievement => {
            const card = document.createElement('div');
            card.className = 'achievement-card unlocked';
            card.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-description">${achievement.description}</div>
            `;
            grid.appendChild(card);
        });
        
        unlockedSection.appendChild(grid);
        page.appendChild(unlockedSection);
    }
    
    if (locked.length > 0) {
        const lockedSection = document.createElement('div');
        lockedSection.innerHTML = '<h3 style="margin-bottom: 1rem;">Locked Achievements</h3>';
        
        const grid = document.createElement('div');
        grid.className = 'achievement-grid';
        
        locked.forEach(achievement => {
            const card = document.createElement('div');
            card.className = 'achievement-card';
            card.innerHTML = `
                <div class="achievement-icon">🔒</div>
                <div class="achievement-name">${achievement.name}</div>
                <div class="achievement-description">${achievement.description}</div>
            `;
            grid.appendChild(card);
        });
        
        lockedSection.appendChild(grid);
        page.appendChild(lockedSection);
    }
    
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar('Achievements', true, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/progress'));
}
