# Trio Lingo 🦉

A fully functional, interactive language learning web application inspired by Duolingo. Built with **Vanilla JavaScript**, HTML5, and CSS3 - no frameworks used.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black)

## 📌 Problem Statement

Language learners need an engaging, gamified platform to practice vocabulary and basic language skills. Traditional learning methods can be boring and ineffective. Trio Lingo provides:

- **Interactive lessons** with multiple question types
- **Gamification** through XP points and streaks to keep users motivated
- **Lives system** that encourages careful thinking
- **Progress tracking** that persists across sessions

## ✨ Features Implemented

### Core Functionality
- 🌍 **Multiple Languages**: Spanish, French, and Japanese courses
- 📚 **Progressive Lessons**: Unlock lessons by completing previous ones
- ❓ **3 Question Types**:
  - Multiple Choice (select correct translation)
  - Type the Answer (keyboard input)
  - Word Arrangement (tap words to form sentences)

### Gamification
- ❤️ **Hearts System**: 5 hearts, lose one per wrong answer
- ⭐ **XP Points**: Earn 10 XP per correct answer, bonus for perfect lessons
- 🔥 **Streak Tracking**: Daily streak counter that persists

### User Experience
- 💾 **LocalStorage Persistence**: Progress saved automatically
- ✅ **Instant Feedback**: Visual/text feedback for correct/incorrect answers
- 📱 **Responsive Design**: Works on desktop and mobile
- 🎨 **Modern UI**: Duolingo-inspired dark theme with animations

## 🧩 DOM Concepts Used

| Concept | Implementation |
|---------|---------------|
| **createElement/appendChild** | Dynamic rendering of courses, lessons, questions |
| **Event Delegation** | Single listener on container handles all child clicks |
| **classList manipulation** | Adding/removing classes for states (selected, correct, locked) |
| **Style manipulation** | Progress bars, animations, feedback colors |
| **Event handling** | Click, input, keydown events for interactivity |
| **Dynamic content** | Questions generated from data, not hardcoded HTML |
| **State-driven UI** | UI updates reactively when state changes |
| **LocalStorage API** | Persistent user progress across sessions |

## 🚀 How to Run

1. **Clone or Download** this repository

2. **Open in Browser**:
   - Simply double-click `index.html`, OR
   - Use a local server (recommended):
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js
     npx serve
     ```

3. **Start Learning**:
   - Select a language course
   - Complete lessons to earn XP and unlock new content
   - Maintain your streak by practicing daily!

## 📁 Project Structure

```
lingolearn/
├── index.html          # Main HTML structure
├── style.css           # All styles and animations
├── js/
│   ├── data.js         # Course and lesson content
│   ├── storage.js      # LocalStorage abstraction
│   ├── state.js        # Central state management
│   ├── ui.js           # DOM manipulation utilities
│   ├── quiz.js         # Quiz engine and logic
│   └── app.js          # Main application controller
└── README.md           # This file
```

## 🎯 Usage Flow

1. **Home Screen** → Select a language (Spanish/French/Japanese)
2. **Lessons Screen** → View all lessons, completed ones marked with ⭐
3. **Quiz Screen** → Answer questions (multiple choice, typing, word arrangement)
4. **Results Screen** → See XP earned and accuracy
5. **Progress Persists** → Refresh page and continue where you left off

## ⚠️ Known Limitations

- **No Backend**: All data is local, no cloud sync
- **Limited Content**: 2-5 lessons per language with 5 questions each
- **Hearts Don't Regenerate Over Time**: Must manually restore
- **No Account System**: Single user per browser
- **Audio**: No pronunciation audio (could be added with Web Audio API)

## 🎨 Technical Highlights

- **Modular JavaScript**: Separation of concerns (data, state, UI, logic)
- **Event Delegation**: Efficient event handling for dynamic elements
- **State Management**: Central state with subscriber pattern
- **CSS Variables**: Easy theming with design tokens
- **Responsive Grid**: Flexbox and CSS Grid for layouts
- **Animations**: CSS transitions and keyframe animations

## 📊 Evaluation Criteria Coverage

| Criteria | How It's Met |
|----------|-------------|
| DOM Manipulation | Dynamic creation/update of all UI elements |
| Event Handling | Click, input, keydown with delegation |
| Application Logic | Quiz engine, state transitions, scoring |
| Data Handling | LocalStorage for persistence, JS objects for data |
| UI/UX | Clean interface, feedback, responsiveness |
| Edge Cases | Input validation, hearts check, locked lessons |

---

Built with ❤️ for Web Dev II Final Project
