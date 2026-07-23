import { createElement } from '../../utils/dom.js';

export function renderFormulaCard(formula, onClick = null) {
    const card = createElement('div', 'formula-card');
    
    const name = createElement('div', 'formula-name');
    name.textContent = formula.name;
    
    const expression = createElement('div', 'formula-expression');
    expression.textContent = formula.formula;
    
    const category = createElement('div', 'formula-category');
    category.textContent = formula.category;
    
    card.appendChild(name);
    card.appendChild(expression);
    card.appendChild(category);
    
    if (onClick) {
        card.addEventListener('click', () => onClick(formula));
    }
    
    return card;
}
