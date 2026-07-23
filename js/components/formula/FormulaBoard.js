import { createElement, clearElement } from '../../utils/dom.js';
import { renderFormulaCard } from './FormulaCard.js';
import { showFormulaModal } from './FormulaModal.js';

export function renderFormulaBoard(formulas, filter = 'all') {
    const container = createElement('div', 'formula-board');
    
    const grid = createElement('div', 'formula-grid');
    
    const filteredFormulas = filter === 'all' 
        ? formulas 
        : formulas.filter(f => f.category === filter);
    
    filteredFormulas.forEach(formula => {
        const card = renderFormulaCard(formula, (f) => showFormulaModal(f));
        grid.appendChild(card);
    });
    
    container.appendChild(grid);
    
    return container;
}
