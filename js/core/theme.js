import { config } from './config.js';
import { eventBus } from './events.js';

class ThemeManager {
    constructor() {
        this.currentTheme = this.loadTheme();
        this.applyTheme(this.currentTheme);
    }

    loadTheme() {
        const saved = localStorage.getItem(config.storageKeys.theme);
        return saved || config.defaultTheme;
    }

    saveTheme(theme) {
        localStorage.setItem(config.storageKeys.theme, theme);
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
        this.currentTheme = theme;
        this.updateThemeColor(theme);
        eventBus.emit('themeChanged', theme);
    }

    updateThemeColor(theme) {
        const meta = document.querySelector('meta[name="theme-color"]');
        if (!meta) return;
        const colors = {
            light: '#6366f1',
            dark: '#0f172a',
            glass: 'rgba(255, 255, 255, 0.8)'
        };
        meta.setAttribute('content', colors[theme] || colors.light);
    }

    setTheme(theme) {
        if (config.themes.includes(theme)) {
            this.applyTheme(theme);
            this.saveTheme(theme);
        }
    }

    getTheme() {
        return this.currentTheme;
    }

    toggleTheme() {
        const themes = config.themes.filter(t => t !== 'glass');
        const currentIndex = themes.indexOf(this.currentTheme);
        const nextIndex = (currentIndex + 1) % themes.length;
        this.setTheme(themes[nextIndex]);
    }
}

export const themeManager = new ThemeManager();