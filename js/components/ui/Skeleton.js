import { createElement } from '../../utils/dom.js';

export function renderSkeleton({ width = '100%', height = '20px', count = 1 }) {
    const container = createElement('div', '');
    container.style.display = 'flex';
    container.style.flexDirection = 'column';
    container.style.gap = '0.5rem';
    
    for (let i = 0; i < count; i++) {
        const skeleton = createElement('div', 'skeleton');
        skeleton.style.width = width;
        skeleton.style.height = height;
        container.appendChild(skeleton);
    }
    
    return container;
}
