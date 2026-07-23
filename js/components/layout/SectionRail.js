import { createElement } from '../../utils/dom.js';
import { router } from '../../core/router.js';

export function renderSectionRail(sections, activeSection = null, classId = null, chapterId = null) {
    const rail = createElement('div', 'section-rail');
    rail.setAttribute('role', 'tablist');
    rail.setAttribute('aria-label', 'Lesson sections');
    
    sections.forEach(section => {
        const sectionButton = createElement('button', `section-pill ${section.id === activeSection ? 'active' : ''}`);
        sectionButton.setAttribute('role', 'tab');
        sectionButton.setAttribute('aria-selected', section.id === activeSection ? 'true' : 'false');
        sectionButton.textContent = section.label;
        const isActive = section.id === activeSection;
        sectionButton.style.cssText = `
            padding: var(--spacing-sm) var(--spacing-md);
            border: 1px solid var(--border);
            border-radius: var(--radius-full);
            background: ${isActive ? 'var(--primary)' : 'var(--bg-primary)'};
            color: ${isActive ? 'white' : 'var(--text-primary)'};
            white-space: nowrap;
            cursor: pointer;
            transition: all var(--transition-fast);
            font-size: var(--font-sm);
            min-height: var(--touch-target-min);
        `;
        if (isActive) {
            sectionButton.setAttribute('aria-current', 'page');
        }
        if (section.onClick) {
            sectionButton.addEventListener('click', section.onClick);
        } else if (classId && chapterId) {
            sectionButton.addEventListener('click', () => {
                if (section.id === 'lab') {
                    router.navigate(`/lab/${classId}/${chapterId}`);
                } else if (section.id === 'quiz') {
                    router.navigate(`/quiz/${classId}/${chapterId}`);
                } else {
                    router.navigate(`/lesson/${classId}/${chapterId}/${section.id}`);
                }
            });
        }
        rail.appendChild(sectionButton);
    });
    
    return rail;
}