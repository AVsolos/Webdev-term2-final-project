/**
 * quiz.js - Quiz engine
 * Handles quiz flow, answer checking, and scoring
 */

const Quiz = {
    currentLesson: null,
    selectedAnswer: null,
    arrangedWords: [],
    isAnswerChecked: false,
    listenersAttached: false,

    /**
     * Start a new lesson quiz
     * @param {string} courseId 
     * @param {number} lessonId 
     */
    start(courseId, lessonId) {
        const course = COURSES[courseId];
        this.currentLesson = course.lessons.find(l => l.id === lessonId);
        this.selectedAnswer = null;
        this.arrangedWords = [];
        this.isAnswerChecked = false;

        State.update({
            currentCourse: courseId,
            currentLesson: lessonId
        });
        State.resetQuiz();

        // Setup event delegation once
        if (!this.listenersAttached) {
            this._setupEventDelegation();
            this.listenersAttached = true;
        }

        UI.renderQuizHearts(State.get().user.hearts);
        this.showCurrentQuestion();
        UI.showScreen('quiz');
    },

    /**
     * Setup event delegation on the quiz content container
     */
    _setupEventDelegation() {
        const quizContent = document.getElementById('quiz-content');

        // Handle all clicks within quiz content
        quizContent.addEventListener('click', (e) => {
            // Multiple choice option clicked
            const optionBtn = e.target.closest('.option-btn');
            if (optionBtn && !this.isAnswerChecked) {
                this._handleOptionClick(optionBtn);
                return;
            }

            // Word chip in word bank clicked
            const wordBankChip = e.target.closest('#word-bank .word-chip');
            if (wordBankChip && !wordBankChip.classList.contains('used') && !this.isAnswerChecked) {
                this._handleWordBankClick(wordBankChip);
                return;
            }

            // Word chip in answer area clicked
            const answerAreaChip = e.target.closest('#answer-area .word-chip');
            if (answerAreaChip && !this.isAnswerChecked) {
                this._handleAnswerAreaClick(answerAreaChip);
                return;
            }
        });

        // Handle input events for type-answer questions
        quizContent.addEventListener('input', (e) => {
            if (e.target.id === 'answer-input' && !this.isAnswerChecked) {
                this.selectedAnswer = e.target.value.trim();
                UI.setCheckButtonEnabled(this.selectedAnswer.length > 0);
            }
        });

        // Handle keydown for Enter key on type-answer
        quizContent.addEventListener('keydown', (e) => {
            if (e.target.id === 'answer-input' && e.key === 'Enter' && !this.isAnswerChecked) {
                if (this.selectedAnswer && this.selectedAnswer.length > 0) {
                    this.checkAnswer();
                }
            }
        });
    },

    /**
     * Handle multiple choice option click
     */
    _handleOptionClick(btn) {
        // Remove previous selection
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));

        // Select this option
        btn.classList.add('selected');
        this.selectedAnswer = parseInt(btn.dataset.index);
        UI.setCheckButtonEnabled(true);
    },

    /**
     * Handle word bank chip click
     */
    _handleWordBankClick(chip) {
        const word = chip.dataset.word;
        this.arrangedWords.push(word);
        chip.classList.add('used');

        // Add to answer area
        const answerArea = document.getElementById('answer-area');
        const newChip = document.createElement('button');
        newChip.className = 'word-chip';
        newChip.dataset.word = word;
        newChip.textContent = word;
        answerArea.appendChild(newChip);

        UI.setCheckButtonEnabled(this.arrangedWords.length > 0);
    },

    /**
     * Handle answer area chip click (remove word)
     */
    _handleAnswerAreaClick(chip) {
        const word = chip.dataset.word;
        const index = this.arrangedWords.indexOf(word);
        if (index > -1) {
            this.arrangedWords.splice(index, 1);
        }

        // Remove from answer area
        chip.remove();

        // Restore in word bank
        const bankChip = document.querySelector(`#word-bank [data-word="${word}"]`);
        if (bankChip) {
            bankChip.classList.remove('used');
        }

        UI.setCheckButtonEnabled(this.arrangedWords.length > 0);
    },

    /**
     * Show the current question
     */
    showCurrentQuestion() {
        const state = State.get();
        const questions = this.currentLesson.questions;

        if (state.currentQuestion >= questions.length) {
            this.finish();
            return;
        }

        const question = questions[state.currentQuestion];
        UI.renderQuestion(question, state.currentQuestion, questions.length);

        // Reset state for new question
        this.selectedAnswer = null;
        this.arrangedWords = [];
        this.isAnswerChecked = false;
        UI.resetCheckButton();

        // Focus input if type-answer question
        if (question.type === 'type-answer') {
            const input = document.getElementById('answer-input');
            if (input) input.focus();
        }
    },

    /**
     * Check the current answer
     */
    checkAnswer() {
        if (this.isAnswerChecked) {
            // Move to next question
            const state = State.get();
            State.update({ currentQuestion: state.currentQuestion + 1 });
            this.showCurrentQuestion();
            return;
        }

        const state = State.get();
        const question = this.currentLesson.questions[state.currentQuestion];
        let isCorrect = false;

        switch (question.type) {
            case 'multiple-choice':
                isCorrect = this.selectedAnswer === question.correct;
                this._showMultipleChoiceFeedback(isCorrect, question.correct);
                break;
            case 'type-answer':
                isCorrect = this.selectedAnswer &&
                    this.selectedAnswer.toLowerCase() === question.correct.toLowerCase();
                this._showTypeAnswerFeedback(isCorrect, question.correct);
                break;
            case 'word-arrange':
                isCorrect = this._checkWordArrange(question.correct);
                break;
        }

        this.isAnswerChecked = true;

        // Update state
        const answers = [...state.quizAnswers, isCorrect];
        let mistakes = state.quizMistakes;

        if (isCorrect) {
            State.addXP(XP_PER_CORRECT);
            UI.showFeedback(true, 'Correct! +10 XP');
        } else {
            mistakes++;
            const heartsLeft = State.loseHeart();
            UI.showFeedback(false, `Incorrect. The answer was: ${this._getCorrectAnswerText(question)}`);
            UI.renderQuizHearts(heartsLeft);

            if (heartsLeft === 0) {
                // Game over
                setTimeout(() => {
                    UI.showScreen('gameover');
                }, 1500);
                return;
            }
        }

        State.update({ quizAnswers: answers, quizMistakes: mistakes });
        UI.setCheckButtonState(isCorrect);
        UI.updateStats(State.get());
    },

    /**
     * Get correct answer as text for feedback
     */
    _getCorrectAnswerText(question) {
        switch (question.type) {
            case 'multiple-choice':
                return question.options[question.correct];
            case 'type-answer':
                return question.correct;
            case 'word-arrange':
                return question.correct.join(' ');
        }
    },

    /**
     * Show feedback for multiple choice
     */
    _showMultipleChoiceFeedback(isCorrect, correctIndex) {
        const options = document.querySelectorAll('.option-btn');
        options.forEach((btn, i) => {
            btn.disabled = true;
            if (i === correctIndex) {
                btn.classList.add('correct');
            } else if (i === this.selectedAnswer && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });
    },

    /**
     * Show feedback for type answer
     */
    _showTypeAnswerFeedback(isCorrect, correctAnswer) {
        const input = document.getElementById('answer-input');
        if (input) {
            input.disabled = true;
            input.classList.add(isCorrect ? 'correct' : 'incorrect');
        }
    },

    /**
     * Check word arrangement answer
     */
    _checkWordArrange(correct) {
        const isCorrect = JSON.stringify(this.arrangedWords) === JSON.stringify(correct);

        const answerArea = document.getElementById('answer-area');
        if (answerArea) {
            answerArea.style.borderColor = isCorrect ? 'var(--success)' : 'var(--danger)';
        }

        return isCorrect;
    },

    /**
     * Finish the quiz and show results
     */
    finish() {
        const state = State.get();
        const answers = state.quizAnswers;
        const correct = answers.filter(a => a).length;
        const total = answers.length;

        // Bonus XP for no mistakes
        let totalXP = correct * XP_PER_CORRECT;
        if (state.quizMistakes === 0) {
            totalXP += XP_BONUS_NO_MISTAKES;
            State.addXP(XP_BONUS_NO_MISTAKES);
        }

        // Mark lesson as complete
        State.completeLesson(state.currentCourse, state.currentLesson);

        UI.showResults(totalXP, correct, total);
        UI.updateStats(State.get());
    },

    /**
     * Exit quiz and go home
     */
    exit() {
        State.update({
            currentCourse: null,
            currentLesson: null,
            currentQuestion: 0,
            quizAnswers: [],
            quizMistakes: 0
        });
        UI.showScreen('home');
    }
};
