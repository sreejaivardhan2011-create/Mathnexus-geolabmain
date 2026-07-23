import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { router } from '../core/router.js';

export function renderAboutPage() {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader('About GeoLab', 'Learn more about this application');
    page.appendChild(header);
    
    const content = document.createElement('div');
    content.innerHTML = `
        <div class="card" style="margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1rem;">What is GeoLab?</h3>
            <p>GeoLab is an offline interactive mathematics learning platform designed for CBSE Classes 6-10. It focuses on Geometry, Mensuration, Coordinate Geometry, and Trigonometry.</p>
        </div>
        
        <div class="card" style="margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1rem;">Features</h3>
            <ul style="list-style: disc; padding-left: 1.5rem;">
                <li>Interactive lessons with visual explanations</li>
                <li>Comprehensive formula board with search</li>
                <li>Geometry lab for hands-on practice</li>
                <li>Quizzes to test your knowledge</li>
                <li>Progress tracking and achievements</li>
                <li>Works completely offline</li>
                <li>Multiple themes (Light, Dark, Glass)</li>
            </ul>
        </div>
        
        <div class="card" style="margin-bottom: 2rem;">
            <h3 style="margin-bottom: 1rem;">Technology</h3>
            <p>Built with vanilla JavaScript, HTML5, CSS3, and Canvas. No frameworks, no dependencies, no backend - just pure web technologies.</p>
        </div>
        
        <div class="card">
            <h3 style="margin-bottom: 1rem;">Version</h3>
            <p>GeoLab v1.0.0</p>
            <p style="margin-top: 0.5rem; color: var(--text-secondary);">© 2026 GeoLab. All rights reserved.</p>
        </div>
    `;
    
    page.appendChild(content);
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar('About', true, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/settings'));
}
