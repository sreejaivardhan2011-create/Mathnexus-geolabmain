import { createElement, removeElement } from '../../utils/dom.js';

export function showToast({ message = '', type = 'info', duration = 3000 }) {
    const container = document.getElementById('toast-container');
    
    const toast = createElement('div', `toast toast-${type}`);
    toast.innerHTML = `
        <span>${getIcon(type)}</span>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease';
        setTimeout(() => removeElement(toast), 300);
    }, duration);
}

function getIcon(type) {
    const icons = {
        success: '✓',
        error: '✕',
        warning: '⚠',
        info: 'ℹ'
    };
    return icons[type] || icons.info;
}
