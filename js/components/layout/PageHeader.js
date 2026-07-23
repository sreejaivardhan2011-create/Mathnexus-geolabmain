import { createElement, appendChildren } from '../../utils/dom.js';

export function renderPageHeader(title, subtitle = '', actions = []) {
    const header = createElement('div', 'page-header');
    
    const titleElement = createElement('h1', 'page-title');
    titleElement.textContent = title;
    
    const children = [titleElement];
    
    if (subtitle) {
        const subtitleElement = createElement('p', 'page-subtitle');
        subtitleElement.textContent = subtitle;
        children.push(subtitleElement);
    }
    
    if (actions.length > 0) {
        const actionsContainer = createElement('div', 'page-actions');
        actionsContainer.style.display = 'flex';
        actionsContainer.style.gap = '0.5rem';
        actionsContainer.style.marginTop = '1rem';
        actions.forEach(action => actionsContainer.appendChild(action));
        children.push(actionsContainer);
    }
    
    appendChildren(header, children);
    
    return header;
}
