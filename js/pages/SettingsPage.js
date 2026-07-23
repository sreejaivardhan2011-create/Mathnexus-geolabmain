import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { renderButton } from '../components/ui/Button.js';
import { themeManager } from '../core/theme.js';
import { store } from '../core/store.js';
import { showToast } from '../components/ui/Toast.js';
import { renderModal, closeModal } from '../components/ui/Modal.js';
import { downloadFile, copyToClipboard } from '../utils/helpers.js';

export function renderSettingsPage() {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader('Settings', 'Customize your experience');
    page.appendChild(header);
    
    const themeSection = document.createElement('div');
    themeSection.className = 'settings-section';
    themeSection.innerHTML = `
        <h3 class="settings-title">Theme</h3>
        <div class="settings-item">
            <span class="settings-label">Select Theme</span>
            <div class="theme-selector">
                <button class="theme-option ${themeManager.getTheme() === 'light' ? 'active' : ''}" onclick="window.setTheme('light')">Light</button>
                <button class="theme-option ${themeManager.getTheme() === 'dark' ? 'active' : ''}" onclick="window.setTheme('dark')">Dark</button>
                <button class="theme-option ${themeManager.getTheme() === 'glass' ? 'active' : ''}" onclick="window.setTheme('glass')">Glass</button>
            </div>
        </div>
    `;
    page.appendChild(themeSection);
    
    const dataSection = document.createElement('div');
    dataSection.className = 'settings-section';
    dataSection.innerHTML = `
        <h3 class="settings-title">Data Management</h3>
        <div class="settings-item">
            <span class="settings-label">Export Progress</span>
            <button class="btn btn-outline btn-sm" onclick="window.exportData()">Export</button>
        </div>
        <div class="settings-item">
            <span class="settings-label">Import Progress</span>
            <button class="btn btn-outline btn-sm" onclick="window.importData()">Import</button>
        </div>
        <div class="settings-item">
            <span class="settings-label" style="color: var(--error);">Reset All Progress</span>
            <button class="btn btn-secondary btn-sm" onclick="window.resetData()">Reset</button>
        </div>
    `;
    page.appendChild(dataSection);
    
    const aboutSection = document.createElement('div');
    aboutSection.className = 'settings-section';
    aboutSection.innerHTML = `
        <h3 class="settings-title">About</h3>
        <div class="settings-item">
            <span class="settings-label">Version</span>
            <span>1.0.0</span>
        </div>
        <div class="settings-item">
            <span class="settings-label">License</span>
            <span>MIT</span>
        </div>
    `;
    page.appendChild(aboutSection);
    
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar('Settings', true, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/settings'));
    
    window.setTheme = (theme) => {
        themeManager.setTheme(theme);
        renderSettingsPage();
    };
    
    window.exportData = () => {
        const data = store.exportData();
        downloadFile(JSON.stringify(data, null, 2), 'geolab-progress.json', 'application/json');
        showToast({ message: 'Data exported successfully!', type: 'success' });
    };
    
    window.importData = () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '.json';
        input.onchange = (e) => {
            const file = e.target.files[0];
            const reader = new FileReader();
            reader.onload = (event) => {
                try {
                    const data = JSON.parse(event.target.result);
                    store.importData(data);
                    showToast({ message: 'Data imported successfully!', type: 'success' });
                    renderSettingsPage();
                } catch {
                    showToast({ message: 'Invalid file format', type: 'error' });
                }
            };
            reader.readAsText(file);
        };
        input.click();
    };
    
    window.resetData = () => {
        renderModal({
            title: 'Reset All Progress',
            content: '<p>Are you sure you want to reset all progress? This action cannot be undone.</p>',
            footer: `
                <button class="btn btn-outline" onclick="window.closeModal()">Cancel</button>
                <button class="btn btn-secondary" onclick="window.confirmReset()">Reset</button>
            `
        });
        
        window.closeModal = closeModal;
        window.confirmReset = () => {
            store.resetAll();
            closeModal();
            showToast({ message: 'All progress has been reset', type: 'warning' });
            renderSettingsPage();
        };
    };
}
