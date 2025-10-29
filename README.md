# 🧘 ManoSathi - Mind's Companion

**An Interactive Health & Wellness Dashboard for Mental and Physical Well-being**

A comprehensive web-based wellness platform designed to promote mental and physical health through interactive assessments, goal tracking, and mindfulness tools. Built entirely with vanilla HTML5, CSS3, and JavaScript (ES6+) - no frameworks, no dependencies.

---

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Installation](#installation)
4. [How to Run](#how-to-run)
5. [Usage Guide](#usage-guide)
6. [Technical Documentation](#technical-documentation)
7. [Project Structure](#project-structure)
8. [Technologies Used](#technologies-used)
9. [Code Quality](#code-quality)
10. [Future Enhancements](#future-enhancements)

---

## 🎯 Project Overview

ManoSathi (मनोसाथी) is a comprehensive wellness dashboard that combines modern web technologies with ancient Indian wellness principles to help users track and improve their mental and physical health. The application features:

- **Bilingual Support**: Complete English and Hindi (हिंदी) translation
- **Zero Dependencies**: Pure vanilla JavaScript implementation
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Data Persistence**: Browser-based localStorage for data retention
- **Ayurvedic Integration**: Traditional Indian medicine principles (Dosha assessment)
- **Modern UI/UX**: Beautiful animations, gradients, and intuitive interactions

**Project Type**: Final Year Academic Project  
**Target Audience**: Indian users seeking mental health and wellness tools  
**Development Time**: 2025  
**License**: Educational Use

---

## ✨ Features

### 1. **Wellness Score Dashboard** 📊
Comprehensive overview displaying:
- Overall wellness score (0-100) based on all activities
- Weekly activity count
- Current streak (consecutive days)
- Your Ayurvedic dosha type

### 2. **Mental Health Assessment** 🧠
10-question comprehensive quiz covering:
- Stress levels and management
- Sleep quality
- Daily motivation and drive
- Anxiety and worry patterns
- Appetite and nutrition
- Social engagement
- Mood stability
- Concentration levels
- Feelings of being overwhelmed
- Overall life satisfaction

Provides detailed feedback with personalized recommendations.

### 3. **Ayurvedic Dosha Assessment** 🌿
8-question quiz to determine your Ayurvedic constitution:
- **Vata** (Air + Space): Creative, energetic, adaptable
- **Pitta** (Fire + Water): Intelligent, focused, ambitious
- **Kapha** (Earth + Water): Calm, steady, compassionate

Includes detailed characteristics and personalized health recommendations.

### 4. **BMI Calculator** 📏
Calculate and track Body Mass Index:
- Height and weight input (metric)
- Automatic BMI calculation
- Category classification (Underweight/Normal/Overweight/Obese)
- Visual feedback with color-coded results

### 5. **7-Day Mood Tracker** 😊
Daily emotional wellness tracking:
- 5-level mood scale (Terrible to Excellent)
- Interactive emoji-based selection
- Custom Canvas-rendered bar chart for 7-day visualization
- Statistics: Average mood, best day, trend analysis
- Visual feedback on selection

### 6. **Sleep Quality Logger** 😴
Comprehensive sleep tracking:
- Hours slept (0-24 with 0.5 increments)
- Quality rating (1-5 stars)
- Visual star display
- Last 7 entries with timestamps
- Stores up to 14 entries

### 7. **Daily Water Intake Tracker** 💧
Hydration monitoring with visual feedback:
- Animated water bottle fill effect
- 8 glasses daily goal (2 liters)
- Percentage visualization
- Milliliters calculation (250ml per glass)
- Weekly average tracking
- Celebration alert on goal completion

### 8. **Stress Relief Exercises** 🧘
Four guided relaxation techniques:
1. **Box Breathing**: 4-4-4-4 breathing pattern
2. **Progressive Muscle Relaxation**: Systematic tension/release
3. **5-4-3-2-1 Grounding**: Sensory awareness technique
4. **Visualization**: Peaceful place meditation

Each includes step-by-step instructions with emoji guidance.

### 9. **Daily Affirmations** ✨
Positive mental wellness statements:
- 20 unique affirmations in English
- 20 unique affirmations in Hindi
- Random selection on demand
- Persistent storage across sessions
- Beautiful gradient card design with pulse animation

### 10. **Guided Zen Timer** 🧘‍♀️
Meditation timer with breathing guidance:
- 5-minute default duration
- Real-time countdown display
- Synchronized breathing cycle:
  - Inhale: 4 seconds (circle expands)
  - Hold: 4 seconds (circle stays large)
  - Exhale: 6 seconds (circle contracts)
- Start, Pause, Reset controls
- Visual breathing circle animation

### 11. **Wellness Goal Tracker** 🎯
Set and achieve wellness goals:
- Custom goal input
- Progress bar visualization (0-100%)
- 20% increment per task completion
- Automatic reset on goal achievement
- Celebration on completion
- Data persistence across sessions

### 12. **Progress History** 📚
Chronological log of all activities:
- Timestamped entries
- Activity details
- Last 10 entries maintained
- Automatic logging of all assessments
- Persistent across browser sessions

### 13. **Download Wellness Report** 📥
Generate and download a comprehensive wellness report:
- Complete activity summary
- Mood, sleep, and water intake statistics
- Dosha assessment results
- Goal progress tracking
- Recent activity history
- Personalized recommendations
- Beautifully formatted text report
- Downloadable as `.txt` file with timestamp

---

## 🚀 Installation

### Prerequisites
- Modern web browser (Chrome, Firefox, Edge, Safari - latest versions)
- No additional software required!

### Steps

1. **Download/Clone the Project**
   ```bash
   # If using Git
   git clone <repository-url>
   cd ManoSathi
   
   # Or download and extract the ZIP file
   ```

2. **Verify File Structure**
   ```
   ManoSathi/
   ├── index.html      # Main HTML structure
   ├── styles.css      # All styling and animations
   ├── script.js       # Application logic
   └── README.md       # Documentation
   ```

That's it! No npm install, no build process, no configuration needed.

---

## 💻 How to Run

### Method 1: Direct File Opening (Simplest)
1. Navigate to the project folder
2. Double-click `index.html`
3. The dashboard opens in your default browser

### Method 2: VS Code Live Server (Recommended for Development)
1. Install [VS Code](https://code.visualstudio.com/)
2. Install the "Live Server" extension
3. Right-click on `index.html`
4. Select "Open with Live Server"
5. Opens at `http://127.0.0.1:5500` with auto-reload

## 📖 Usage Guide

### Getting Started
1. **Language Selection**: Use the dropdown in the header to switch between English and हिंदी (Hindi)
2. **Complete Assessments**: Take the Mental Health and Dosha quizzes to get personalized insights
3. **Track Daily Habits**: Use mood tracker, sleep logger, and water tracker daily
4. **Set Goals**: Create wellness goals and track progress
5. **Practice Mindfulness**: Use the Zen timer and stress relief exercises
6. **View Progress**: Check the wellness dashboard and history

### Detailed Feature Usage

#### Mental Health Assessment
1. Answer all 10 questions honestly
2. Click "Submit Assessment"
3. Read your personalized feedback and recommendations
4. Results are automatically saved to history

#### Dosha Assessment
1. Answer all 8 questions based on your characteristics
2. Click "Get My Dosha Type"
3. Read your dosha description and recommendations
4. Your dosha type is displayed on the dashboard

#### Mood Tracker
1. Click on the emoji that best represents your current mood
2. View the 7-day chart showing your mood trends
3. Check statistics for average mood and trends

#### Sleep Logger
1. Enter hours slept (e.g., 7.5)
2. Select quality (1-5 stars)
3. Click "Log Sleep"
4. View history in the Recent Sleep Log section

#### Water Tracker
1. Click "Add Glass" for each 250ml glass of water
2. Watch the bottle fill up (goal: 8 glasses)
3. View your daily intake and weekly average
4. Click "Reset Today" to start fresh

#### Download Wellness Report
1. Navigate to the Wellness Score Dashboard section at the top of the page
2. Click the "📥 Download Wellness Report" button
3. A comprehensive text report will be automatically downloaded
4. The report includes all your wellness data, statistics, and recommendations

---

## 🔧 Technical Documentation

### Architecture Overview

The application follows a **three-file architecture**:
- **HTML** (semantic markup with data-translate attributes)
- **CSS** (variables, animations, responsive design)
- **JavaScript** (vanilla ES6+, event-driven, no dependencies)

### State Management

Uses **browser localStorage** for data persistence with the following schema:

```javascript
{
  "preferredLanguage": "en" | "hi",
  "wellnessGoal": "string",
  "goalProgress": "0-100",
  "wellnessHistory": [...],      // Last 10 entries
  "moodData": {...},              // Date -> mood (1-5)
  "sleepLog": [...],              // Last 14 entries
  "waterData": {...},             // Date -> glasses (0-8)
  "userDosha": "vata|pitta|kapha",
  "lastAffirmation": "string",
  "lastAffirmationLang": "en" | "hi"
}
```

### Internationalization (i18n)

- **Translation Dictionary**: ~175 keys in `translations` object
- **Support**: English and Hindi
- **Switching**: `switchLanguage()` function with `data-translate` attributes
- **Persistence**: Language preference saved in localStorage

### Key Algorithms

#### Wellness Score Calculation (0-100)
```javascript
Score = (History * 2) + (MoodAvg / 5 * 20) + (SleepAvg / 5 * 20) + 
        (WaterToday / 8 * 20) + (GoalProgress / 100 * 20)
```

#### Dosha Determination
- Voting system across 8 questions
- Each question = vote for one dosha
- Dominant dosha = highest vote count

#### Streak Calculation
- Checks consecutive days from today backward
- Counts days with any activity in history
- Stops when gap detected

#### Report Generation
- Collects all wellness data from localStorage
- Calculates averages and statistics
- Formats data into a comprehensive text report
- Uses Blob API for file creation
- Triggers download with timestamped filename

### Canvas API Chart

The mood chart is rendered using pure HTML5 Canvas:
- Custom bar chart with gradients
- Axes, labels, and values
- Responsive sizing
- 7-day rolling window

---

## 📁 Project Structure

```
ManoSathi/
│
├── index.html          # Main HTML (500+ lines)
│   ├── Header with language toggle
│   ├── Mental Health Assessment (10 questions)
│   ├── BMI Calculator
│   ├── Dosha Assessment (8 questions)
│   ├── Mood Tracker with Canvas
│   ├── Sleep Logger
│   ├── Water Tracker
│   ├── Stress Relief Exercises
│   ├── Daily Affirmations
│   ├── Guided Zen Timer
│   ├── Wellness Goal Tracker
│   ├── Progress History
│   ├── Download Wellness Report
│   └── Footer
│
├── styles.css          # Complete styling (940+ lines)
│   ├── CSS Variables for theming
│   ├── Responsive design (mobile-first)
│   ├── Card-based layout
│   ├── Breathing animation keyframes
│   ├── Progress bar styling
│   ├── Button states
│   └── Media queries
│
├── script.js           # Application logic (1,344+ lines)
│   ├── Translation dictionary (EN/HI)
│   ├── Language switching
│   ├── Quiz scoring (10 questions)
│   ├── Dosha assessment with database
│   ├── BMI calculation
│   ├── Mood tracking with Canvas
│   ├── Sleep logging
│   ├── Water tracking
│   ├── Exercise library
│   ├── Affirmations generator
│   ├── Wellness score dashboard
│   ├── Zen timer with breathing
│   ├── Goal tracking
│   ├── History management
│   └── Event listeners
│
└── README.md           # This file
```

**Total Lines of Code**: ~2,780 lines

---

## 🛠️ Technologies Used

### Frontend Stack
- **HTML5**: Semantic markup, data attributes, accessibility
- **CSS3**: 
  - Flexbox & Grid layouts
  - CSS Variables (Custom Properties)
  - Keyframe animations
  - Media queries
  - Gradient backgrounds
  - Transitions and transforms
- **JavaScript (ES6+)**:
  - Arrow functions
  - Template literals
  - Destructuring
  - const/let declarations
  - Array methods (forEach, map, filter, reduce)
  - Object manipulation
  - Async timing functions

### Design Patterns
- **Module Pattern**: Organized code structure
- **Event-Driven Architecture**: User interaction handling
- **State Management**: Multi-state coordination
- **Observer Pattern**: localStorage synchronization

## 📝 Credits & Acknowledgments

- **NIMHANS** (National Institute of Mental Health and Neuro-Sciences) for mental health resources
- Traditional Indian wellness practices (Yoga, Pranayama, Ayurveda)
- Modern web development best practices and standards
- All open-source resources and documentation used as reference

---

## 📞 Support & Resources

### For Users
- Review the in-app resources section for wellness information
- Contact NIMHANS 24/7 Helpline: 080-46110007
- Use browser DevTools (F12) for debugging

### For Developers
- Check browser console for JavaScript errors
- Validate HTML using W3C validator
- Inspect localStorage in DevTools → Application
- Test in multiple browsers for compatibility

---

## 📄 License

This project is created for **educational purposes** as part of a final year academic submission. Feel free to use it for learning and demonstration purposes.

---

## 🌟 Key Highlights

- ✨ **Zero Dependencies**: Pure vanilla JavaScript
- 🌐 **Bilingual Support**: Complete English and Hindi translations
- 📱 **Responsive Design**: Works on all devices
- 💾 **Data Persistence**: LocalStorage integration
- 🎨 **Modern UI/UX**: Beautiful animations and interactions
- 🧘 **Wellness Focus**: Mental health and Ayurvedic integration
- 📊 **Data Visualization**: Custom Canvas charts
- 🎯 **Goal Tracking**: Comprehensive progress monitoring

---

**🎯 ManoSathi - Empowering wellness through technology** 🧘‍♀️

*"A healthy mind leads to a healthy life"*
