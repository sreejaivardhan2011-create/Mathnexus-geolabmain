import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { router } from '../core/router.js';
import { curriculum } from '../data/curriculum.js';

export function renderClassSelection() {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader('Select Your Class', 'Choose your class to start learning');
    page.appendChild(header);
    
    const grid = document.createElement('div');
    grid.className = 'grid grid-3';
    
    [6, 7, 8, 9, 10].forEach(classId => {
        const chapters = curriculum[classId] || [];
        const card = document.createElement('div');
        card.className = 'class-card';
        card.innerHTML = `
            <div class="class-number">${classId}</div>
            <div class="class-name">Class ${classId}</div>
            <div style="margin-top: 0.5rem; font-size: 0.875rem; color: var(--text-secondary);">
                ${chapters.length} Chapters
            </div>
        `;
        card.addEventListener('click', () => router.navigate(`/class/${classId}`));
        grid.appendChild(card);
    });
    
    page.appendChild(grid);
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar('Select Class', true, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/classes'));
}
