export function createElement(tag, className = '', textContent = '') {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (textContent) element.textContent = textContent;
    return element;
}

export function setAttributes(element, attributes) {
    for (const [key, value] of Object.entries(attributes)) {
        element.setAttribute(key, value);
    }
}

export function appendChildren(parent, children) {
    children.forEach(child => parent.appendChild(child));
}

export function removeElement(element) {
    if (element && element.parentNode) {
        element.parentNode.removeChild(element);
    }
}

export function clearElement(element) {
    while (element.firstChild) {
        element.removeChild(element.firstChild);
    }
}

export function addClass(element, className) {
    if (element) element.classList.add(className);
}

export function removeClass(element, className) {
    if (element) element.classList.remove(className);
}

export function toggleClass(element, className) {
    if (element) element.classList.toggle(className);
}

export function hasClass(element, className) {
    return element ? element.classList.contains(className) : false;
}

export function showElement(element) {
    if (element) element.classList.remove('hidden');
}

export function hideElement(element) {
    if (element) element.classList.add('hidden');
}

export function querySelector(selector, parent = document) {
    return parent.querySelector(selector);
}

export function querySelectorAll(selector, parent = document) {
    return Array.from(parent.querySelectorAll(selector));
}

export function onEvent(element, event, handler, options = {}) {
    if (element) element.addEventListener(event, handler, options);
}

export function offEvent(element, event, handler) {
    if (element) element.removeEventListener(event, handler);
}

export function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

export function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}
