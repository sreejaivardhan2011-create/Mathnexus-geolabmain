import { createElement, appendChildren } from '../../utils/dom.js';

export function renderCard({ title = '', content = '', footer = '', interactive = false, onClick = null }) {
    const card = createElement('div', `card ${interactive ? 'card-interactive' : ''}`);
    
    if (title) {
        const titleElement = createElement('h3', '');
        titleElement.textContent = title;
        titleElement.style.marginBottom = '0.5rem';
        card.appendChild(titleElement);
    }
    
    if (content) {
        const contentElement = createElement('div', '');
        contentElement.innerHTML = content;
        card.appendChild(contentElement);
    }
    
    if (footer) {
        const footerElement = createElement('div', '');
        footerElement.innerHTML = footer;
        footerElement.style.marginTop = '1rem';
        footerElement.style.paddingTop = '1rem';
        footerElement.style.borderTop = '1px solid var(--border)';
        card.appendChild(footerElement);
    }
    
    if (interactive && onClick) {
        card.addEventListener('click', onClick);
    }
    
    return card;
}
