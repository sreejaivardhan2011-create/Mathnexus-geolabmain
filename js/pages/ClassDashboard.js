import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { renderProgressBar } from '../components/ui/ProgressBar.js';
import { router } from '../core/router.js';
import { getChapters } from '../data/curriculum.js';
import { store } from '../core/store.js';
import { progressEngine } from '../engines/progress.engine.js';

export function renderClassDashboard(params) {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    const classId = parseInt(params.classId);
    const chapters = getChapters(classId);
    
    progressEngine.refresh();
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader(`Class ${classId}`, `${chapters.length} Chapters Available`);
    page.appendChild(header);
    
    const classProgress = progressEngine.getClassProgress(classId);
    
    if (classProgress > 0) {
        const progressSection = document.createElement('div');
        progressSection.style.marginBottom = '2rem';
        progressSection.innerHTML = `
            <h4 style="margin-bottom: 0.5rem;">Class Progress</h4>
            ${renderProgressBar({ value: classProgress, max: 100, showLabel: true, label: `${classProgress}% Complete` }).container.outerHTML}
        `;
        page.appendChild(progressSection);
    }
    
    const chapterList = document.createElement('div');
    chapterList.className = 'chapter-list';
    
    chapters.forEach(chapter => {
        const key = `${classId}-${chapter.id}`;
        const progress = store.state.progress[key];
        const completed = progress?.completed || false;
        const completedSections = progress?.completedSections?.length || 0;
        
        const item = document.createElement('div');
        item.className = 'chapter-item';
        item.innerHTML = `
            <div class="chapter-info">
                <div class="chapter-title">${chapter.name}</div>
                <div class="chapter-meta">
                    ${completed ? '✅ Completed' : `${completedSections}/10 sections`}
                </div>
            </div>
            <div class="chapter-progress">
                ${renderProgressBar({ value: completedSections, max: 10, showLabel: false }).container.outerHTML}
            </div>
        `;
        item.addEventListener('click', () => router.navigate(`/lesson/${classId}/${chapter.id}/introduction`));
        chapterList.appendChild(item);
    });
    
    page.appendChild(chapterList);
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar(`Class ${classId}`, true, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/classes'));
}
