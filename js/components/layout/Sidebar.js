import { createElement, appendChildren } from '../../utils/dom.js';

export function renderSidebar(items, activeId = null) {
    const sidebar = createElement('aside', 'sidebar');
    sidebar.style.cssText = `
        width: 250px;
        background: var(--bg-secondary);
        border-right: 1px solid var(--border);
        padding: var(--spacing-md);
        display: flex;
        flex-direction: column;
        gap: var(--spacing-sm);
    `;
    
    items.forEach(item => {
        const sidebarItem = createElement('button', `sidebar-item ${item.id === activeId ? 'active' : ''}`);
        sidebarItem.style.cssText = `
            padding: var(--spacing-sm) var(--spacing-md);
            border: none;
            background: ${item.id === activeId ? 'var(--primary)' : 'transparent'};
            color: ${item.id === activeId ? 'white' : 'var(--text-primary)'};
            border-radius: var(--radius-md);
            cursor: pointer;
            text-align: left;
            transition: all var(--transition-fast);
        `;
        sidebarItem.textContent = item.label;
        sidebarItem.addEventListener('click', () => item.onClick());
        sidebar.appendChild(sidebarItem);
    });
    
    return sidebar;
}
