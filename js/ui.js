/**
 * ui.js - UI rendering and DOM manipulation
 * Handles all dynamic DOM updates
 */

const UI = {
    // Screen references
    screens: {
        home: document.getElementById('home-screen'),
        lessons: document.getElementById('lessons-screen'),
        quiz: document.getElementById('quiz-screen'),
        results: document.getElementById('results-screen'),
        gameover: document.getElementById('gameover-screen')
    },

    // Element references
    elements: {
        streakCount: document.getElementById('streak-count'),
        xpCount: document.getElementById('xp-count'),
        heartsCount: document.getElementById('hearts-count'),
        coursesContainer: document.getElementById('courses-container'),
        lessonsContainer: document.getElementById('lessons-container'),
        courseTitle: document.getElementById('course-title'),
        courseProgressFill: document.getElementById('course-progress-fill'),
        courseProgressText: document.getElementById('course-progress-text'),
        quizContent: document.getElementById('quiz-content'),
        quizProgressFill: document.getElementById('quiz-progress-fill'),
        quizHearts: document.getElementById('quiz-hearts'),
        checkBtn: document.getElementById('check-answer'),
        feedbackToast: document.getElementById('feedback-toast'),
        xpEarned: document.getElementById('xp-earned'),
        accuracy: document.getElementById('accuracy'),
        resultsIcon: document.getElementById('results-icon'),
        resultsTitle: document.getElementById('results-title')
    },

    /**
     * Switch to a different screen
     * @param {string} screenName - Name of screen to show
     */
    showScreen(screenName) {
        Object.values(this.screens).forEach(screen => {
            screen.classList.remove('active');
        });
        this.screens[screenName].classList.add('active');
    },

    /**
     * Update header stats display
     * @param {Object} state - Current app state
     */
    updateStats(state) {
        this.elements.streakCount.textContent = state.user.streak;
        this.elements.xpCount.textContent = state.user.xp;
        this.elements.heartsCount.textContent = state.user.hearts;
    },

    /**
     * Render course cards on home screen
     */
    renderCourses() {
        const container = this.elements.coursesContainer;
        container.innerHTML = '';

        Object.values(COURSES).forEach(course => {
            const card = document.createElement('div');
            card.className = 'course-card';
            card.dataset.courseId = course.id;
            card.innerHTML = `
                <div class="course-flag">${course.flag}</div>
                <div class="course-name">${course.name}</div>
                <div class="course-lessons">${course.lessons.length} lessons</div>
            `;
            container.appendChild(card);
        });
    },

    /**
     * Render lessons for a course
     * @param {string} courseId - ID of course
     */
    renderLessons(courseId) {
        const course = COURSES[courseId];
        const container = this.elements.lessonsContainer;
        const state = State.get();

        this.elements.courseTitle.textContent = `${course.flag} ${course.name}`;
        container.innerHTML = '';

        // Calculate progress
        const completedCount = state.completedLessons[courseId]?.length || 0;
        const totalLessons = course.lessons.length;
        const progressPercent = Math.round((completedCount / totalLessons) * 100);

        this.elements.courseProgressFill.style.width = `${progressPercent}%`;
        this.elements.courseProgressText.textContent = `${progressPercent}% Complete`;

        course.lessons.forEach(lesson => {
            const isCompleted = State.isLessonCompleted(courseId, lesson.id);
            const isUnlocked = State.isLessonUnlocked(courseId, lesson.id);

            const card = document.createElement('div');
            card.className = `lesson-card ${isCompleted ? 'completed' : ''} ${!isUnlocked ? 'locked' : ''}`;
            card.dataset.lessonId = lesson.id;
            card.dataset.courseId = courseId;

            card.innerHTML = `
                <div class="lesson-icon">${isCompleted ? '✓' : lesson.icon}</div>
                <div class="lesson-info">
                    <div class="lesson-title">${lesson.title}</div>
                    <div class="lesson-desc">${lesson.description}</div>
                </div>
                <div class="lesson-status">
                    ${!isUnlocked ? '🔒' : isCompleted ? '⭐' : '→'}
                </div>
            `;

            container.appendChild(card);
        });
    },

    /**
     * Render hearts in quiz header
     * @param {number} hearts - Current heart count
     */
    renderQuizHearts(hearts) {
        const container = this.elements.quizHearts;
        container.innerHTML = '';

        for (let i = 0; i < MAX_HEARTS; i++) {
            const heart = document.createElement('span');
            heart.className = `heart ${i >= hearts ? 'lost' : ''}`;
            heart.textContent = '❤️';
            container.appendChild(heart);
        }
    },

    /**
     * Update quiz progress bar
     * @param {number} current - Current question index
     * @param {number} total - Total questions
     */
    updateQuizProgress(current, total) {
        const percent = ((current) / total) * 100;
        this.elements.quizProgressFill.style.width = `${percent}%`;
    },

    /**
     * Render a question based on type
     * @param {Object} question - Question data
     * @param {number} index - Question index
     * @param {number} total - Total questions
     */
    renderQuestion(question, index, total) {
        const container = this.elements.quizContent;
        container.innerHTML = '';

        this.updateQuizProgress(index, total);

        const questionDiv = document.createElement('div');
        questionDiv.className = 'question-container';

        switch (question.type) {
            case 'multiple-choice':
                questionDiv.innerHTML = this._renderMultipleChoice(question);
                break;
            case 'type-answer':
                questionDiv.innerHTML = this._renderTypeAnswer(question);
                break;
            case 'word-arrange':
                questionDiv.innerHTML = this._renderWordArrange(question);
                break;
        }

        container.appendChild(questionDiv);
        this.elements.checkBtn.disabled = true;
        this.elements.checkBtn.classList.remove('correct', 'incorrect');
    },

    /**
     * Render multiple choice question HTML
     */
    _renderMultipleChoice(question) {
        const optionsHtml = question.options.map((opt, i) => `
            <button class="option-btn" data-index="${i}">${opt}</button>
        `).join('');

        return `
            <div class="question-type">Select the correct translation</div>
            <div class="question-prompt">${question.prompt}</div>
            <div class="question-text">${question.question}</div>
            <div class="options-grid">${optionsHtml}</div>
        `;
    },

    /**
     * Render type answer question HTML
     */
    _renderTypeAnswer(question) {
        return `
            <div class="question-type">Type your answer</div>
            <div class="question-prompt">${question.prompt}</div>
            <div class="question-text">${question.question}</div>
            <input type="text" class="type-answer-input" id="answer-input" 
                   placeholder="Type your answer here..." autocomplete="off">
        `;
    },

    /**
     * Render word arrangement question HTML
     */
    _renderWordArrange(question) {
        const shuffledWords = [...question.words].sort(() => Math.random() - 0.5);
        const wordsHtml = shuffledWords.map(word => `
            <button class="word-chip" data-word="${word}">${word}</button>
        `).join('');

        return `
            <div class="question-type">Arrange the words</div>
            <div class="question-text">${question.question}</div>
            <div class="answer-area" id="answer-area"></div>
            <div class="word-bank" id="word-bank">${wordsHtml}</div>
        `;
    },

    /**
     * Show feedback toast
     * @param {boolean} isCorrect - Whether answer was correct
     * @param {string} message - Feedback message
     */
    showFeedback(isCorrect, message) {
        const toast = this.elements.feedbackToast;
        toast.className = `feedback-toast ${isCorrect ? 'correct' : 'incorrect'} show`;
        toast.querySelector('.feedback-icon').textContent = isCorrect ? '✅' : '❌';
        toast.querySelector('.feedback-text').textContent = message;

        setTimeout(() => {
            toast.classList.remove('show');
        }, 1500);
    },

    /**
     * Show results screen
     * @param {number} xp - XP earned
     * @param {number} correct - Correct answers
     * @param {number} total - Total questions
     * @param {boolean} failed - If ran out of hearts
     */
    showResults(xp, correct, total, failed = false) {
        const accuracyPercent = Math.round((correct / total) * 100);

        if (failed) {
            this.elements.resultsIcon.textContent = '😢';
            this.elements.resultsTitle.textContent = 'Almost there!';
        } else {
            this.elements.resultsIcon.textContent = accuracyPercent === 100 ? '🎉' : '👍';
            this.elements.resultsTitle.textContent = accuracyPercent === 100 ? 'Perfect!' : 'Lesson Complete!';
        }

        this.elements.xpEarned.textContent = `+${xp}`;
        this.elements.accuracy.textContent = `${accuracyPercent}%`;

        this.showScreen('results');
    },

    /**
     * Enable/disable check button
     * @param {boolean} enabled 
     */
    setCheckButtonEnabled(enabled) {
        this.elements.checkBtn.disabled = !enabled;
    },

    /**
     * Update check button state for feedback
     * @param {boolean} isCorrect 
     */
    setCheckButtonState(isCorrect) {
        this.elements.checkBtn.classList.add(isCorrect ? 'correct' : 'incorrect');
        this.elements.checkBtn.textContent = 'Continue';
        this.elements.checkBtn.disabled = false; // Enable the button to continue
    },

    /**
     * Reset check button to default
     */
    resetCheckButton() {
        this.elements.checkBtn.classList.remove('correct', 'incorrect');
        this.elements.checkBtn.textContent = 'Check';
        this.elements.checkBtn.disabled = true;
    }
};
