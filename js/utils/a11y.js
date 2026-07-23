export function setAriaLabel(element, label) {
    if (element) element.setAttribute('aria-label', label);
}

export function setAriaRole(element, role) {
    if (element) element.setAttribute('role', role);
}

export function setAriaExpanded(element, expanded) {
    if (element) element.setAttribute('aria-expanded', expanded);
}

export function setAriaHidden(element, hidden) {
    if (element) element.setAttribute('aria-hidden', hidden);
}

export function setAriaPressed(element, pressed) {
    if (element) element.setAttribute('aria-pressed', pressed);
}

export function setAriaDisabled(element, disabled) {
    if (element) element.setAttribute('aria-disabled', disabled);
}

export function setAriaLive(element, politeness = 'polite') {
    if (element) element.setAttribute('aria-live', politeness);
}

export function announce(message, politeness = 'polite') {
    const announcer = document.createElement('div');
    announcer.setAttribute('role', 'status');
    announcer.setAttribute('aria-live', politeness);
    announcer.setAttribute('aria-atomic', 'true');
    announcer.className = 'sr-only';
    announcer.style.cssText = 'position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0, 0, 0, 0); white-space: nowrap; border: 0;';
    announcer.textContent = message;
    document.body.appendChild(announcer);
    
    setTimeout(() => {
        document.body.removeChild(announcer);
    }, 1000);
}

export function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            if (e.shiftKey) {
                if (document.activeElement === firstFocusable) {
                    lastFocusable.focus();
                    e.preventDefault();
                }
            } else {
                if (document.activeElement === lastFocusable) {
                    firstFocusable.focus();
                    e.preventDefault();
                }
            }
        }
    });
}

export function setFocus(element) {
    if (element) {
        setTimeout(() => element.focus(), 100);
    }
}

export function isReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}
