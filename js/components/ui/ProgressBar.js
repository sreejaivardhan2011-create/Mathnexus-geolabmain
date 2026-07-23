import { createElement } from '../../utils/dom.js';

export function renderProgressBar({ value = 0, max = 100, showLabel = false, label = '' }) {
    const container = createElement('div', '');
    container.style.width = '100%';
    
    if (showLabel) {
        const labelElement = createElement('div', '');
        labelElement.style.display = 'flex';
        labelElement.style.justifyContent = 'space-between';
        labelElement.style.marginBottom = '0.25rem';
        labelElement.style.fontSize = 'var(--font-sm)';
        labelElement.innerHTML = `
            <span>${label}</span>
            <span>${Math.round((value / max) * 100)}%</span>
        `;
        container.appendChild(labelElement);
    }
    
    const progressBar = createElement('div', 'progress-bar');
    
    const progressFill = createElement('div', 'progress-fill');
    progressFill.style.width = `${(value / max) * 100}%`;
    
    progressBar.appendChild(progressFill);
    container.appendChild(progressBar);
    
    return { container, progressFill };
}
