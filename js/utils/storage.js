export function setItem(key, value) {
    try {
        const serialized = JSON.stringify(value);
        localStorage.setItem(key, serialized);
        return true;
    } catch (error) {
        console.error('Storage set error:', error);
        return false;
    }
}

export function getItem(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.error('Storage get error:', error);
        return defaultValue;
    }
}

export function removeItem(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Storage remove error:', error);
        return false;
    }
}

export function clear() {
    try {
        localStorage.clear();
        return true;
    } catch (error) {
        console.error('Storage clear error:', error);
        return false;
    }
}

export function hasItem(key) {
    return localStorage.getItem(key) !== null;
}

export function getKeys() {
    return Object.keys(localStorage);
}

export function getSize() {
    let total = 0;
    for (const key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
            total += localStorage[key].length + key.length;
        }
    }
    return total;
}
