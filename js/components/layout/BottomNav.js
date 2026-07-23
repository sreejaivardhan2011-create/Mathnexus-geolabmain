import { createElement, appendChildren } from '../../utils/dom.js';
import { router } from '../../core/router.js';

const navItems = [
    { id: 'home', icon: '🏠', label: 'Home', route: '/' },
    { id: 'classes', icon: '📚', label: 'Classes', route: '/classes' },
    { id: 'formulas', icon: '📋', label: 'Formulas', route: '/formulas' },
    { id: 'progress', icon: '📊', label: 'Progress', route: '/progress' },
    { id: 'settings', icon: '⚙️', label: 'Settings', route: '/settings' }
];

export function renderBottomNav(activeRoute = '/') {
    const nav = createElement('nav', 'bottom-nav');
    
    navItems.forEach(item => {
        const navItem = createElement('button', `nav-item ${item.route === activeRoute ? 'active' : ''}`);
        navItem.innerHTML = `
            <span class="nav-icon">${item.icon}</span>
            <span>${item.label}</span>
        `;
        navItem.setAttribute('aria-label', item.label);
        navItem.addEventListener('click', () => router.navigate(item.route));
        nav.appendChild(navItem);
    });
    
    return nav;
}
