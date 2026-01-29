/**
 * storage.js - LocalStorage management
 * Handles saving and loading user progress
 */

const Storage = {
    STORAGE_KEY: 'triolingo_progress',

    /**
     * Save state to LocalStorage
     * @param {Object} state - The state object to save
     */
    save(state) {
        try {
            const data = JSON.stringify(state);
            localStorage.setItem(this.STORAGE_KEY, data);
        } catch (error) {
            console.error('Failed to save progress:', error);
        }
    },

    /**
     * Load state from LocalStorage
     * @returns {Object|null} The saved state or null if none exists
     */
    load() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            return data ? JSON.parse(data) : null;
        } catch (error) {
            console.error('Failed to load progress:', error);
            return null;
        }
    },

    /**
     * Clear all saved data
     */
    clear() {
        localStorage.removeItem(this.STORAGE_KEY);
    },

    /**
     * Check if saved data exists
     * @returns {boolean}
     */
    exists() {
        return localStorage.getItem(this.STORAGE_KEY) !== null;
    }
};
