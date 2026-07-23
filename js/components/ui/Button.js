import { createElement } from '../../utils/dom.js';

export function renderButton({ text = '', icon = '', variant = 'primary', size = 'md', disabled = false, onClick = null }) {
    const button = createElement('button', `btn btn-${variant} btn-${size}`);
    if (disabled) button.disabled = true;
    
    let content = '';
    if (icon) content += `<span>${icon}</span>`;
    if (text) content += `<span>${text}</span>`;
    button.innerHTML = content;
    
    if (onClick) {
        button.addEventListener('click', onClick);
    }
    
    return button;
}
