import { createElement } from '../../utils/dom.js';

export function renderTextBlock(content) {
    const block = createElement('div', 'lesson-text-block');
    block.innerHTML = content;
    block.style.marginBottom = '1rem';
    block.style.lineHeight = '1.8';
    return block;
}

export function renderHeadingBlock(text, level = 3) {
    const block = createElement(`h${level}`, 'lesson-heading');
    block.textContent = text;
    block.style.margin = '1.5rem 0 1rem';
    block.style.fontWeight = '600';
    return block;
}

export function renderListBlock(items, ordered = false) {
    const block = createElement(ordered ? 'ol' : 'ul', 'lesson-list');
    block.style.paddingLeft = '1.5rem';
    block.style.marginBottom = '1rem';
    
    items.forEach(item => {
        const li = createElement('li', '');
        li.textContent = item;
        li.style.marginBottom = '0.5rem';
        block.appendChild(li);
    });
    
    return block;
}

export function renderExampleBlock(title, content, solution) {
    const block = createElement('div', 'lesson-example-block');
    block.style.background = 'var(--bg-tertiary)';
    block.style.padding = '1rem';
    block.style.borderRadius = '8px';
    block.style.marginBottom = '1rem';
    block.style.borderLeft = '4px solid var(--primary)';
    
    const titleEl = createElement('h4', '');
    titleEl.textContent = title;
    titleEl.style.marginBottom = '0.5rem';
    
    const contentEl = createElement('div', '');
    contentEl.innerHTML = content;
    contentEl.style.marginBottom = '0.5rem';
    
    const solutionEl = createElement('div', '');
    solutionEl.innerHTML = `<strong>Solution:</strong> ${solution}`;
    
    block.appendChild(titleEl);
    block.appendChild(contentEl);
    block.appendChild(solutionEl);
    
    return block;
}

export function renderFormulaBlock(formula) {
    const block = createElement('div', 'lesson-formula-block');
    block.style.background = 'var(--bg-tertiary)';
    block.style.padding = '1rem';
    block.style.borderRadius = '8px';
    block.style.marginBottom = '1rem';
    block.style.textAlign = 'center';
    block.style.fontFamily = 'Times New Roman, serif';
    block.style.fontSize = '1.2rem';
    block.style.fontStyle = 'italic';
    
    block.textContent = formula;
    
    return block;
}

export function renderNoteBlock(content, type = 'info') {
    const block = createElement('div', `lesson-note-block note-${type}`);
    const icons = {
        info: 'ℹ️',
        warning: '⚠️',
        tip: '💡',
        important: '❗'
    };
    block.style.cssText = `
        padding: 1rem;
        border-radius: 8px;
        margin-bottom: 1rem;
        background: var(--bg-tertiary);
        border-left: 4px solid var(--primary);
    `;
    block.innerHTML = `<span style="margin-right: 0.5rem;">${icons[type] || 'ℹ️'}</span> ${content}`;
    
    return block;
}

export function renderActivityBlock(title, instructions) {
    const block = createElement('div', 'lesson-activity-block');
    block.style.background = 'linear-gradient(135deg, var(--primary-light) 0%, var(--secondary) 100%)';
    block.style.color = 'white';
    block.style.padding = '1.5rem';
    block.style.borderRadius = '12px';
    block.style.marginBottom = '1rem';
    
    const titleEl = createElement('h4', '');
    titleEl.textContent = `🎯 ${title}`;
    titleEl.style.marginBottom = '0.5rem';
    
    const instructionsEl = createElement('div', '');
    instructionsEl.innerHTML = instructions;
    
    block.appendChild(titleEl);
    block.appendChild(instructionsEl);
    
    return block;
}

export function renderQuizBlock(question, options, correctAnswer) {
    const block = createElement('div', 'lesson-quiz-block');
    block.style.background = 'var(--bg-secondary)';
    block.style.padding = '1rem';
    block.style.borderRadius = '8px';
    block.style.marginBottom = '1rem';
    block.style.border = '2px solid var(--border)';
    
    const questionEl = createElement('p', '');
    questionEl.innerHTML = `<strong>Question:</strong> ${question}`;
    questionEl.style.marginBottom = '0.75rem';
    
    const optionsContainer = createElement('div', '');
    optionsContainer.style.display = 'flex';
    optionsContainer.style.flexDirection = 'column';
    optionsContainer.style.gap = '0.5rem';
    
    options.forEach((option, index) => {
        const optionEl = createElement('button', 'quiz-option-btn');
        optionEl.style.padding = '0.5rem 1rem';
        optionEl.style.border = '1px solid var(--border)';
        optionEl.style.borderRadius = '4px';
        optionEl.style.background = 'var(--bg-primary)';
        optionEl.style.cursor = 'pointer';
        optionEl.style.textAlign = 'left';
        optionEl.textContent = `${String.fromCharCode(65 + index)}. ${option}`;
        
        optionEl.addEventListener('click', () => {
            const isCorrect = index === correctAnswer;
            optionEl.style.background = isCorrect ? 'var(--accent)' : 'var(--error)';
            optionEl.style.color = 'white';
            optionEl.disabled = true;
            
            if (!isCorrect) {
                optionsContainer.children[correctAnswer].style.background = 'var(--accent)';
                optionsContainer.children[correctAnswer].style.color = 'white';
            }
        });
        
        optionsContainer.appendChild(optionEl);
    });
    
    block.appendChild(questionEl);
    block.appendChild(optionsContainer);
    
    return block;
}

export function renderSVGDiagram(svgContent) {
    const block = createElement('div', 'lesson-diagram-block');
    block.style.textAlign = 'center';
    block.style.margin = '1.5rem 0';
    block.style.padding = '1rem';
    block.style.background = 'var(--bg-secondary)';
    block.style.borderRadius = '8px';
    
    block.innerHTML = svgContent;
    
    return block;
}
