import { clearElement } from '../utils/dom.js';
import { renderTopBar } from '../components/layout/TopBar.js';
import { renderBottomNav } from '../components/layout/BottomNav.js';
import { renderPageHeader } from '../components/layout/PageHeader.js';
import { renderFormulaBoard } from '../components/formula/FormulaBoard.js';
import { formulaData } from '../data/formulaData.js';
import { formulaEngine } from '../engines/formula.engine.js';

export function renderFormulaBoardPage() {
    const container = document.getElementById('page-container');
    clearElement(container);
    
    formulaEngine.loadFormulas(formulaData);
    
    const page = document.createElement('div');
    page.className = 'page';
    
    const header = renderPageHeader('Formula Board', 'Browse and search mathematical formulas');
    page.appendChild(header);
    
    const searchInput = document.createElement('input');
    searchInput.className = 'search-bar';
    searchInput.placeholder = 'Search formulas...';
    searchInput.addEventListener('input', (e) => {
        const filtered = formulaEngine.search(e.target.value);
        board.innerHTML = '';
        board.appendChild(renderFormulaBoard(filtered, 'all'));
    });
    page.appendChild(searchInput);
    
    const filterTabs = document.createElement('div');
    filterTabs.className = 'filter-tabs';
    
    const categories = formulaEngine.getCategories();
    categories.forEach(category => {
        const tab = document.createElement('button');
        tab.className = 'filter-tab';
        tab.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        tab.addEventListener('click', () => {
            document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            const filtered = formulaEngine.filterByCategory(category);
            board.innerHTML = '';
            board.appendChild(renderFormulaBoard(filtered, category));
        });
        if (category === 'all') tab.classList.add('active');
        filterTabs.appendChild(tab);
    });
    
    page.appendChild(filterTabs);
    
    const board = document.createElement('div');
    board.appendChild(renderFormulaBoard(formulaData, 'all'));
    page.appendChild(board);
    
    container.appendChild(page);
    
    document.getElementById('top-bar').innerHTML = '';
    document.getElementById('top-bar').appendChild(renderTopBar('Formula Board', true, true));
    
    document.getElementById('bottom-nav').innerHTML = '';
    document.getElementById('bottom-nav').appendChild(renderBottomNav('/formulas'));
}
