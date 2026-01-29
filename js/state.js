/**
 * state.js - Application state management
 * Central state store with update notifications
 */

const State = {
    // Default initial state
    _state: {
        user: {
            xp: 0,
            streak: 0,
            lastActive: null,
            hearts: MAX_HEARTS
        },
        completedLessons: {}, // { courseId: [lessonIds] }
        currentCourse: null,
        currentLesson: null,
        currentQuestion: 0,
        quizAnswers: [], // Track answers for results
        quizMistakes: 0
    },

    // Subscribers for state changes
    _subscribers: [],

    /**
     * Initialize state from storage or defaults
     */
    init() {
        const savedState = Storage.load();
        if (savedState) {
            this._state = { ...this._state, ...savedState };
            // Check and update streak
            this._checkStreak();
        }
        this._notifySubscribers();
    },

    /**
     * Get current state (read-only copy)
     */
    get() {
        return { ...this._state };
    },

    /**
     * Update state with new values
     * @param {Object} updates - Partial state updates
     */
    update(updates) {
        this._state = { ...this._state, ...updates };
        this._persist();
        this._notifySubscribers();
    },

    /**
     * Subscribe to state changes
     * @param {Function} callback - Function to call on state change
     */
    subscribe(callback) {
        this._subscribers.push(callback);
    },

    /**
     * Notify all subscribers of state change
     */
    _notifySubscribers() {
        this._subscribers.forEach(cb => cb(this._state));
    },

    /**
     * Persist state to storage
     */
    _persist() {
        Storage.save({
            user: this._state.user,
            completedLessons: this._state.completedLessons
        });
    },

    /**
     * Check and update streak based on last active date
     */
    _checkStreak() {
        const today = new Date().toDateString();
        const lastActive = this._state.user.lastActive;

        if (!lastActive) {
            return; // First time user
        }

        const lastDate = new Date(lastActive);
        const todayDate = new Date(today);
        const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));

        if (diffDays > 1) {
            // Streak broken - more than 1 day gap
            this._state.user.streak = 0;
        }
        // If diffDays is 0, same day - keep streak
        // If diffDays is 1, consecutive day - streak continues
    },

    /**
     * Record lesson completion and update streak
     */
    recordActivity() {
        const today = new Date().toDateString();
        const lastActive = this._state.user.lastActive;

        if (lastActive !== today) {
            // New day of activity
            if (lastActive) {
                const lastDate = new Date(lastActive);
                const todayDate = new Date(today);
                const diffDays = Math.floor((todayDate - lastDate) / (1000 * 60 * 60 * 24));

                if (diffDays === 1) {
                    // Consecutive day - increment streak
                    this._state.user.streak += 1;
                } else if (diffDays > 1) {
                    // Streak broken
                    this._state.user.streak = 1;
                }
            } else {
                // First activity ever
                this._state.user.streak = 1;
            }
            this._state.user.lastActive = today;
        }
    },

    /**
     * Add XP to user
     * @param {number} amount - XP to add
     */
    addXP(amount) {
        this._state.user.xp += amount;
        this._persist();
        this._notifySubscribers();
    },

    /**
     * Lose a heart
     * @returns {number} Remaining hearts
     */
    loseHeart() {
        if (this._state.user.hearts > 0) {
            this._state.user.hearts -= 1;
            this._persist();
            this._notifySubscribers();
        }
        return this._state.user.hearts;
    },

    /**
     * Restore all hearts
     */
    restoreHearts() {
        this._state.user.hearts = MAX_HEARTS;
        this._persist();
        this._notifySubscribers();
    },

    /**
     * Mark a lesson as completed
     * @param {string} courseId 
     * @param {number} lessonId 
     */
    completeLesson(courseId, lessonId) {
        if (!this._state.completedLessons[courseId]) {
            this._state.completedLessons[courseId] = [];
        }
        if (!this._state.completedLessons[courseId].includes(lessonId)) {
            this._state.completedLessons[courseId].push(lessonId);
        }
        this.recordActivity();
        this._persist();
        this._notifySubscribers();
    },

    /**
     * Check if a lesson is completed
     * @param {string} courseId 
     * @param {number} lessonId 
     * @returns {boolean}
     */
    isLessonCompleted(courseId, lessonId) {
        return this._state.completedLessons[courseId]?.includes(lessonId) || false;
    },

    /**
     * Check if a lesson is unlocked (previous lesson completed or first lesson)
     * @param {string} courseId 
     * @param {number} lessonId 
     * @returns {boolean}
     */
    isLessonUnlocked(courseId, lessonId) {
        if (lessonId === 1) return true; // First lesson always unlocked
        return this.isLessonCompleted(courseId, lessonId - 1);
    },

    /**
     * Reset quiz state for new lesson
     */
    resetQuiz() {
        this._state.currentQuestion = 0;
        this._state.quizAnswers = [];
        this._state.quizMistakes = 0;
        this._notifySubscribers();
    }
};
