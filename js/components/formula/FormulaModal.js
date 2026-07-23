import { renderModal, closeModal } from '../ui/Modal.js';
import { store } from '../../core/store.js';

export function showFormulaModal(formula) {
    const content = `
        <div style="margin-bottom: 1rem;">
            <h4 style="font-size: 1.25rem; margin-bottom: 0.5rem;">Formula</h4>
            <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: 8px; font-family: monospace; font-size: 1.1rem;">
                ${formula.formula}
            </div>
        </div>
        
        <div style="margin-bottom: 1rem;">
            <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Meaning</h4>
            <p>${formula.meaning}</p>
        </div>
        
        <div style="margin-bottom: 1rem;">
            <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Variables</h4>
            <ul style="list-style: disc; padding-left: 1.5rem;">
                ${formula.variables.map(v => `<li><strong>${v.symbol}:</strong> ${v.description} (${v.unit})</li>`).join('')}
            </ul>
        </div>
        
        <div style="margin-bottom: 1rem;">
            <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Memory Trick</h4>
            <p style="font-style: italic; color: var(--text-secondary);">${formula.memoryTrick}</p>
        </div>
        
        <div style="margin-bottom: 1rem;">
            <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Example</h4>
            <div style="background: var(--bg-tertiary); padding: 1rem; border-radius: 8px;">
                ${formula.example}
            </div>
        </div>
        
        <div style="margin-bottom: 1rem;">
            <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Common Mistake</h4>
            <p style="color: var(--error);">${formula.commonMistake}</p>
        </div>
        
        <div>
            <h4 style="font-size: 1.1rem; margin-bottom: 0.5rem;">Difficulty</h4>
            <span class="badge badge-${getDifficultyBadge(formula.difficulty)}">${formula.difficulty}</span>
        </div>
    `;
    
    const footer = `
        <button class="btn btn-outline" onclick="window.closeFormulaModal()">Close</button>
        <button class="btn btn-primary" onclick="window.bookmarkFormula()">📌 Bookmark</button>
    `;
    
    renderModal({
        title: formula.name,
        content,
        footer,
        onClose: () => {
            window.closeFormulaModal = null;
            window.bookmarkFormula = null;
        }
    });
    
    window.closeFormulaModal = closeModal;
    window.bookmarkFormula = () => {
        store.addBookmark('formula', formula.id);
        closeModal();
    };
}

function getDifficultyBadge(difficulty) {
    const badges = {
        Easy: 'success',
        Medium: 'warning',
        Hard: 'secondary'
    };
    return badges[difficulty] || 'primary';
}
