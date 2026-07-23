import { store } from '../core/store.js';

export class FormulaEngine {
    constructor() {
        this.searchQuery = '';
        this.currentCategory = 'all';
        this.formulas = [];
    }

    loadFormulas(formulas) {
        this.formulas = formulas;
    }

    search(query) {
        this.searchQuery = query.toLowerCase();
        return this.formulas.filter(formula => 
            formula.name.toLowerCase().includes(this.searchQuery) ||
            formula.category.toLowerCase().includes(this.searchQuery) ||
            formula.formula.toLowerCase().includes(this.searchQuery)
        );
    }

    filterByCategory(category) {
        this.currentCategory = category;
        if (category === 'all') {
            return this.formulas;
        }
        return this.formulas.filter(formula => formula.category === category);
    }

    getCategories() {
        const categories = new Set(this.formulas.map(f => f.category));
        return ['all', ...Array.from(categories)];
    }

    getRecent(limit = 10) {
        const history = store.state.history
            .filter(h => h.type === 'formula')
           slice(0, limit);
        
        return history.map(h => 
            this.formulas.find(f => f.id === h.id)
        ).filter(Boolean);
    }

    getBookmarks() {
        return store.state.bookmarks
            .filter(b => b.type === 'formula')
            .map(b => this.formulas.find(f => f.id === b.id))
            .filter(Boolean);
    }

    addToHistory(formulaId, title) {
        store.addToHistory('formula', formulaId, title);
    }

    toggleBookmark(formulaId, title) {
        const isBookmarked = store.state.bookmarks.some(
            b => b.type === 'formula' && b.id === formulaId
        );
        
        if (isBookmarked) {
            store.removeBookmark('formula', formulaId);
            return false;
        } else {
            store.addBookmark('formula', formulaId);
            return true;
        }
    }

    isBookmarked(formulaId) {
        return store.state.bookmarks.some(
            b => b.type === 'formula' && b.id === formulaId
        );
    }

    reset() {
        this.searchQuery = '';
        this.currentCategory = 'all';
    }
}

export const formulaEngine = new FormulaEngine();
