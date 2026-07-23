import { eventBus } from './events.js';

class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.params = {};
        this.initialized = false;
    }

    init() {
        if (this.initialized) return;
        this.initialized = true;
        window.addEventListener('popstate', () => this.handleRoute());
        this.handleRoute();
    }

    addRoute(path, handler) {
        this.routes[path] = handler;
    }

    navigate(path, params = {}) {
        const url = this.buildPath(path, params);
        window.history.pushState({}, '', url);
        this.params = params;
        this.handleRoute();
    }

    buildPath(path, params) {
        let url = path;
        for (const [key, value] of Object.entries(params)) {
            url = url.replace(`:${key}`, value);
        }
        return url;
    }

    handleRoute() {
        const path = window.location.pathname;
        this.currentRoute = this.matchRoute(path);
        
        if (this.currentRoute) {
            const handler = this.routes[this.currentRoute.pattern];
            if (handler) {
                handler(this.currentRoute.params);
            }
        } else {
            this.navigate('/');
        }
        
        eventBus.emit('routeChanged', { path, params: this.currentRoute?.params });
    }

    matchRoute(path) {
        for (const pattern in this.routes) {
            const params = this.extractParams(pattern, path);
            if (params !== null) {
                return { pattern, params };
            }
        }
        return null;
    }

    extractParams(pattern, path) {
        const patternParts = pattern.split('/');
        const pathParts = path.split('/');
        
        if (patternParts.length !== pathParts.length) {
            return null;
        }
        
        const params = {};
        for (let i = 0; i < patternParts.length; i++) {
            const patternPart = patternParts[i];
            const pathPart = pathParts[i];
            
            if (patternPart.startsWith(':')) {
                const paramName = patternPart.slice(1);
                params[paramName] = pathPart;
            } else if (patternPart !== pathPart) {
                return null;
            }
        }
        
        return params;
    }

    getCurrentRoute() {
        return this.currentRoute;
    }

    getParams() {
        return this.currentRoute?.params || {};
    }
}

export const router = new Router();
