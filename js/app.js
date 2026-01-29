/**
 * app.js - Main application controller
 * Initializes app and sets up event listeners
 */

const App = {
    /**
     * Initialize the application
     */
    init() {
        // Initialize state from storage
        State.init();

        // Subscribe to state changes
        State.subscribe((state) => {
            UI.updateStats(state);
        });

        // Render initial UI
        UI.renderCourses();
        UI.updateStats(State.get());

        // Setup event listeners
        this.setupEventListeners();

        console.log('Trio Lingo initialized! 🦉');
    },

    /**
     * Setup all event listeners using event delegation
     */
    setupEventListeners() {
        // Course selection (Home screen)
        document.getElementById('courses-container').addEventListener('click', (e) => {
            const card = e.target.closest('.course-card');
            if (card) {
                const courseId = card.dataset.courseId;
                this.selectCourse(courseId);
            }
        });

        // Back button (Lessons screen)
        document.getElementById('back-to-home').addEventListener('click', () => {
            UI.showScreen('home');
        });

        // Lesson selection (Lessons screen)
        document.getElementById('lessons-container').addEventListener('click', (e) => {
            const card = e.target.closest('.lesson-card');
            if (card && !card.classList.contains('locked')) {
                const courseId = card.dataset.courseId;
                const lessonId = parseInt(card.dataset.lessonId);
                this.startLesson(courseId, lessonId);
            }
        });

        // Check answer button (Quiz screen)
        document.getElementById('check-answer').addEventListener('click', () => {
            Quiz.checkAnswer();
        });

        // Close quiz button
        document.getElementById('close-quiz').addEventListener('click', () => {
            if (confirm('Are you sure you want to exit? Progress will be lost.')) {
                Quiz.exit();
            }
        });

        // Continue button (Results screen)
        document.getElementById('continue-btn').addEventListener('click', () => {
            const state = State.get();
            if (state.currentCourse) {
                UI.renderLessons(state.currentCourse);
                UI.showScreen('lessons');
            } else {
                UI.showScreen('home');
            }
        });

        // Game over buttons
        document.getElementById('restore-hearts').addEventListener('click', () => {
            State.restoreHearts();
            UI.updateStats(State.get());
            UI.showScreen('home');
        });

        document.getElementById('go-home').addEventListener('click', () => {
            Quiz.exit();
        });

        // Keyboard shortcuts
        document.addEventListener('keydown', (e) => {
            // Press Enter to check answer in quiz
            if (e.key === 'Enter') {
                const checkBtn = document.getElementById('check-answer');
                if (!checkBtn.disabled && UI.screens.quiz.classList.contains('active')) {
                    Quiz.checkAnswer();
                }
            }
        });
    },

    /**
     * Select a course and show lessons
     * @param {string} courseId 
     */
    selectCourse(courseId) {
        State.update({ currentCourse: courseId });
        UI.renderLessons(courseId);
        UI.showScreen('lessons');
    },

    /**
     * Start a lesson
     * @param {string} courseId 
     * @param {number} lessonId 
     */
    startLesson(courseId, lessonId) {
        const state = State.get();

        // Check if user has hearts
        if (state.user.hearts === 0) {
            UI.showScreen('gameover');
            return;
        }

        Quiz.start(courseId, lessonId);
    }
};

// Initialize app when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
