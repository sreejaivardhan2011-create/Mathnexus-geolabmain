import { createElement, appendChildren } from '../../utils/dom.js';
import { themeManager } from '../../core/theme.js';

export function renderTopBar(title = 'GeoLab', showBack = false, showTheme = true) {
    const topBar = createElement('header', 'top-bar');
    
    const leftSection = createElement('div', 'top-bar-left');
    
    if (showBack) {
        const backButton = createElement('button', 'btn btn-ghost btn-back');
        backButton.innerHTML = '← Back';
        backButton.setAttribute('aria-label', 'Go back');
        backButton.addEventListener('click', () => window.history.back());
        leftSection.appendChild(backButton);
    }
    
    const logo = createElement('div', 'top-bar-logo');
    logo.innerHTML = `<span aria-hidden="true" style="font-size: 24px;">📐</span> ${title}`;
    leftSection.appendChild(logo);
    
    const rightSection = createElement('div', 'top-bar-actions');
    
    if (showTheme) {
        const themeButton = createElement('button', 'theme-toggle-btn');
        const currentTheme = themeManager.getTheme();
        const isDark = currentTheme === 'dark';
        themeButton.innerHTML = isDark ? '☀️' : '🌙';
        themeButton.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        themeButton.setAttribute('title', isDark ? 'Light Mode' : 'Dark Mode');
        themeButton.addEventListener('click', () => {
            themeManager.toggleTheme();
            const newTheme = themeManager.getTheme();
            const nowDark = newTheme === 'dark';
            themeButton.innerHTML = nowDark ? '☀️' : '🌙';
            themeButton.setAttribute('aria-label', nowDark ? 'Switch to light mode' : 'Switch to dark mode');
            themeButton.setAttribute('title', nowDark ? 'Light Mode' : 'Dark Mode');
            themeButton.classList.add('theme-flip');
            setTimeout(() => themeButton.classList.remove('theme-flip'), 300);
        });
        rightSection.appendChild(themeButton);
    }
    
    appendChildren(topBar, [leftSection, rightSection]);
    
    return topBar;
}