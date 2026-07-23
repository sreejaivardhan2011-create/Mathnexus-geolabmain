import { createElement, appendChildren, removeElement } from '../../utils/dom.js';
import { setFocus, trapFocus } from '../../utils/a11y.js';

let currentModal = null;

export function renderModal({ title = '', content = '', footer = '', onClose = null }) {
    if (currentModal) {
        closeModal();
    }
    
    const overlay = createElement('div', 'modal-overlay');
    
    const modal = createElement('div', 'modal');
    
    const header = createElement('div', 'modal-header');
    
    const titleElement = createElement('h3', 'modal-title');
    titleElement.textContent = title;
    
    const closeButton = createElement('button', 'modal-close');
    closeButton.innerHTML = '×';
    closeButton.setAttribute('aria-label', 'Close modal');
    closeButton.addEventListener('click', () => closeModal());
    
    appendChildren(header, [titleElement, closeButton]);
    
    const body = createElement('div', 'modal-body');
    body.innerHTML = content;
    
    const children = [header, body];
    
    if (footer) {
        const footerElement = createElement('div', 'modal-footer');
        footerElement.innerHTML = footer;
        children.push(footerElement);
    }
    
    appendChildren(modal, children);
    overlay.appendChild(modal);
    
    const closeHandler = (e) => {
        if (e.target === overlay) {
            closeModal();
        }
    };
    overlay.addEventListener('click', closeHandler);
    
    const escapeHandler = (e) => {
        if (e.key === 'Escape') {
            closeModal();
        }
    };
    document.addEventListener('keydown', escapeHandler);
    
    const container = document.getElementById('modal-container');
    container.appendChild(overlay);
    
    trapFocus(modal);
    setFocus(closeButton);
    
    currentModal = {
        overlay,
        closeHandler,
        escapeHandler,
        onClose
    };
    
    document.body.style.overflow = 'hidden';
}

export function closeModal() {
    if (currentModal) {
        currentModal.overlay.removeEventListener('click', currentModal.closeHandler);
        document.removeEventListener('keydown', currentModal.escapeHandler);
        
        if (currentModal.onClose) {
            currentModal.onClose();
        }
        
        removeElement(currentModal.overlay);
        currentModal = null;
        document.body.style.overflow = '';
    }
}
