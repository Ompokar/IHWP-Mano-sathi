// ============================================
// TRANSLATION DICTIONARY - NEW FEATURE 3
// ============================================
console.log('ManoSathi script loaded!');

const translations = {
    en: {
        mainTitle: "🧘 ManoSathi",
        subtitle: "Your Companion for Mind, Body & Soul",
        languageLabel: "Language/भाषा:",
        assessmentTitle: "Mental Health Assessment",
        assessmentDesc: "Answer a few questions to check your mental wellness.",
        question1: "<strong>1.</strong> How often do you feel stressed?",
        question2: "<strong>2.</strong> How well do you sleep at night?",
        question3: "<strong>3.</strong> Do you feel motivated in daily activities?",
        rarely: "Rarely",
        sometimes: "Sometimes",
        often: "Often",
        always: "Always",
        veryWell: "Very Well",
        well: "Well",
        poorly: "Poorly",
        veryPoorly: "Very Poorly",
        submitBtn: "Submit Assessment",
        bmiTitle: "BMI Calculator",
        bmiDesc: "Calculate your Body Mass Index to track physical wellness.",
        heightLabel: "Height (cm):",
        weightLabel: "Weight (kg):",
        calculateBtn: "Calculate BMI",
        zenTimerTitle: "Guided Zen Timer",
        zenTimerDesc: "Practice mindful breathing with our guided meditation timer.",
        breathingReady: "Ready to begin",
        breathingInhale: "Inhale (4s)",
        breathingHold: "Hold (4s)",
        breathingExhale: "Exhale (6s)",
        startBtn: "Start",
        pauseBtn: "Pause",
        resetBtn: "Reset",
        goalTrackerTitle: "Wellness Goal Tracker",
        goalTrackerDesc: "Set and track your daily wellness goals.",
        goalInputLabel: "Your Wellness Goal:",
        goalPlaceholder: "e.g., Walk 30 minutes daily",
        setGoalBtn: "Set Goal",
        currentGoalLabel: "Current Goal:",
        noGoalSet: "No goal set yet",
        completeTaskBtn: "Complete Task",
        resetProgressBtn: "Reset Progress",
        progressTitle: "Progress History",
        progressDesc: "Track your wellness journey over time.",
        noHistoryYet: "No history available yet. Complete assessments to see your progress!",
        resourcesTitle: "Wellness Resources",
        resourcesDesc: "Helpful resources for your mental and physical health.",
        resource1Title: "Mental Health Helpline:",
        resource1Desc: "NIMHANS: 080-46110007 (24/7)",
        resource2Title: "Meditation Apps:",
        resource2Desc: "Headspace, Calm, Insight Timer",
        resource3Title: "Yoga Practices:",
        resource3Desc: "Pranayama, Surya Namaskar, Shavasana",
        resource4Title: "Nutrition Guide:",
        resource4Desc: "Balanced diet with whole grains, fruits, and vegetables",
        footerText: "© 2025 ManoSathi. Empowering wellness through technology.",
        
        // Dashboard
        dashboardTitle: "Wellness Score Dashboard",
        dashboardDesc: "Your overall wellness score based on all activities.",
        overallScore: "Overall Score",
        outOf100: "out of 100",
        activitiesCompleted: "Activities",
        thisWeek: "this week",
        currentStreak: "Streak",
        days: "days",
        yourDosha: "Your Dosha",
        notTested: "Not Tested",
        ayurvedic: "Ayurvedic type",
        
        // Expanded Mental Health Questions
        assessmentDesc: "Answer these questions to check your mental wellness comprehensively.",
        question4: "<strong>4.</strong> How often do you feel anxious or worried?",
        question5: "<strong>5.</strong> How is your appetite?",
        question6: "<strong>6.</strong> How often do you engage in social activities?",
        question7: "<strong>7.</strong> Do you experience mood swings?",
        question8: "<strong>8.</strong> How is your concentration level?",
        question9: "<strong>9.</strong> Do you feel overwhelmed by responsibilities?",
        question10: "<strong>10.</strong> How satisfied are you with your life overall?",
        veryGood: "Very Good",
        good: "Good",
        poor: "Poor",
        veryPoor: "Very Poor",
        veryOften: "Very Often",
        never: "Never",
        excellent: "Excellent",
        fair: "Fair",
        verySatisfied: "Very Satisfied",
        satisfied: "Satisfied",
        dissatisfied: "Dissatisfied",
        veryDissatisfied: "Very Dissatisfied",
        
        // Dosha Assessment
        doshaTitle: "Ayurvedic Dosha Assessment",
        doshaDesc: "Discover your Ayurvedic body type (Vata, Pitta, or Kapha) based on your characteristics.",
        doshaQ1: "<strong>1.</strong> Your body frame is:",
        doshaQ1A: "Thin, light, small bones",
        doshaQ1B: "Medium, moderate build",
        doshaQ1C: "Large, heavy, solid build",
        doshaQ2: "<strong>2.</strong> Your skin type is:",
        doshaQ2A: "Dry, rough, cool",
        doshaQ2B: "Warm, oily, prone to irritation",
        doshaQ2C: "Thick, moist, smooth",
        doshaQ3: "<strong>3.</strong> Your appetite is generally:",
        doshaQ3A: "Variable, irregular",
        doshaQ3B: "Strong, can't skip meals",
        doshaQ3C: "Steady, can skip meals easily",
        doshaQ4: "<strong>4.</strong> Your energy levels:",
        doshaQ4A: "Come in bursts, tire easily",
        doshaQ4B: "Moderate, consistent",
        doshaQ4C: "Steady, good endurance",
        doshaQ5: "<strong>5.</strong> Under stress, you tend to:",
        doshaQ5A: "Become anxious and worried",
        doshaQ5B: "Become irritable and angry",
        doshaQ5C: "Become withdrawn and lethargic",
        doshaQ6: "<strong>6.</strong> Your sleep pattern:",
        doshaQ6A: "Light, interrupted, 5-6 hours",
        doshaQ6B: "Moderate, 6-8 hours",
        doshaQ6C: "Deep, long, 8+ hours",
        doshaQ7: "<strong>7.</strong> Your learning style:",
        doshaQ7A: "Quick to learn, quick to forget",
        doshaQ7B: "Sharp, focused learner",
        doshaQ7C: "Slow to learn, never forget",
        doshaQ8: "<strong>8.</strong> Your body temperature preference:",
        doshaQ8A: "Prefer warm, dislike cold/wind",
        doshaQ8B: "Prefer cool, dislike heat",
        doshaQ8C: "Prefer warm, dislike cold/damp",
        submitDoshaBtn: "Get My Dosha Type",
        
        // Mood Tracker
        moodTrackerTitle: "7-Day Mood Tracker",
        moodTrackerDesc: "Track your daily mood to identify patterns and improve emotional wellness.",
        todayMood: "How are you feeling today?",
        avgMood: "Average Mood",
        bestDay: "Best Day",
        moodTrend: "Trend",
        
        // Sleep Logger
        sleepTitle: "Sleep Quality Logger",
        sleepDesc: "Track your sleep to improve rest quality.",
        sleepHours: "Hours Slept:",
        sleepQuality: "Quality (1-5):",
        logSleepBtn: "Log Sleep",
        sleepHistory: "Recent Sleep Log",
        noSleepData: "No sleep data logged yet.",
        
        // Water Tracker
        waterTitle: "Daily Water Intake Tracker",
        waterDesc: "Stay hydrated! Track your daily water consumption (Goal: 8 glasses).",
        addGlass: "Add Glass",
        resetWater: "Reset Today",
        todayIntake: "Today's Intake:",
        weeklyAvg: "Weekly Average:",
        
        // Stress Relief Exercises
        exercisesTitle: "Stress Relief Exercises",
        exercisesDesc: "Quick exercises to reduce stress and anxiety instantly.",
        ex1Title: "Box Breathing",
        ex1Desc: "Inhale 4s → Hold 4s → Exhale 4s → Hold 4s",
        ex2Title: "Progressive Muscle Relaxation",
        ex2Desc: "Tense and release muscle groups systematically",
        ex3Title: "5-4-3-2-1 Grounding",
        ex3Desc: "5 things you see, 4 you hear, 3 you touch, 2 you smell, 1 you taste",
        ex4Title: "Visualization",
        ex4Desc: "Imagine a peaceful, calming place in detail",
        tryIt: "Try It",
        
        // Affirmations
        affirmationsTitle: "Daily Affirmations",
        affirmationsDesc: "Positive statements to boost your mental wellness.",
        affirmationDefault: "I am capable of handling whatever comes my way.",
        newAffirmation: "New Affirmation"
    },
    hi: {
        mainTitle: "🧘 मनोसाथी",
        subtitle: "मन, शरीर और आत्मा के लिए आपका साथी",
        languageLabel: "भाषा/Language:",
        assessmentTitle: "मानसिक स्वास्थ्य मूल्यांकन",
        assessmentDesc: "अपनी मानसिक सेहत जांचने के लिए कुछ प्रश्नों के उत्तर दें।",
        question1: "<strong>1.</strong> आप कितनी बार तनाव महसूस करते हैं?",
        question2: "<strong>2.</strong> आप रात में कितनी अच्छी तरह सोते हैं?",
        question3: "<strong>3.</strong> क्या आप दैनिक गतिविधियों में प्रेरित महसूस करते हैं?",
        rarely: "कभी-कभी",
        sometimes: "कुछ समय",
        often: "अक्सर",
        always: "हमेशा",
        veryWell: "बहुत अच्छी तरह",
        well: "अच्छी तरह",
        poorly: "खराब",
        veryPoorly: "बहुत खराब",
        submitBtn: "मूल्यांकन जमा करें",
        bmiTitle: "बीएमआई कैलकुलेटर",
        bmiDesc: "शारीरिक स्वास्थ्य को ट्रैक करने के लिए अपने बॉडी मास इंडेक्स की गणना करें।",
        heightLabel: "ऊंचाई (सेमी):",
        weightLabel: "वजन (किलो):",
        calculateBtn: "बीएमआई की गणना करें",
        zenTimerTitle: "निर्देशित ध्यान टाइमर",
        zenTimerDesc: "हमारे निर्देशित ध्यान टाइमर के साथ सचेत श्वास का अभ्यास करें।",
        breathingReady: "शुरू करने के लिए तैयार",
        breathingInhale: "श्वास लें (4 सेकंड)",
        breathingHold: "रोकें (4 सेकंड)",
        breathingExhale: "श्वास छोड़ें (6 सेकंड)",
        startBtn: "शुरू करें",
        pauseBtn: "रोकें",
        resetBtn: "रीसेट करें",
        goalTrackerTitle: "स्वास्थ्य लक्ष्य ट्रैकर",
        goalTrackerDesc: "अपने दैनिक स्वास्थ्य लक्ष्य निर्धारित करें और ट्रैक करें।",
        goalInputLabel: "आपका स्वास्थ्य लक्ष्य:",
        goalPlaceholder: "उदा., प्रतिदिन 30 मिनट चलें",
        setGoalBtn: "लक्ष्य निर्धारित करें",
        currentGoalLabel: "वर्तमान लक्ष्य:",
        noGoalSet: "अभी तक कोई लक्ष्य निर्धारित नहीं",
        completeTaskBtn: "कार्य पूर्ण करें",
        resetProgressBtn: "प्रगति रीसेट करें",
        progressTitle: "प्रगति इतिहास",
        progressDesc: "समय के साथ अपनी स्वास्थ्य यात्रा को ट्रैक करें।",
        noHistoryYet: "अभी तक कोई इतिहास उपलब्ध नहीं है। अपनी प्रगति देखने के लिए मूल्यांकन पूरा करें!",
        resourcesTitle: "स्वास्थ्य संसाधन",
        resourcesDesc: "आपके मानसिक और शारीरिक स्वास्थ्य के लिए उपयोगी संसाधन।",
        resource1Title: "मानसिक स्वास्थ्य हेल्पलाइन:",
        resource1Desc: "निमहंस: 080-46110007 (24/7)",
        resource2Title: "ध्यान ऐप्स:",
        resource2Desc: "Headspace, Calm, Insight Timer",
        resource3Title: "योग अभ्यास:",
        resource3Desc: "प्राणायाम, सूर्य नमस्कार, शवासन",
        resource4Title: "पोषण गाइड:",
        resource4Desc: "साबुत अनाज, फल और सब्जियों के साथ संतुलित आहार",
        footerText: "© 2025 मनोसाथी। प्रौद्योगिकी के माध्यम से स्वास्थ्य को सशक्त बनाना।",
        
        // Dashboard
        dashboardTitle: "स्वास्थ्य स्कोर डैशबोर्ड",
        dashboardDesc: "सभी गतिविधियों के आधार पर आपका समग्र स्वास्थ्य स्कोर।",
        overallScore: "कुल स्कोर",
        outOf100: "100 में से",
        activitiesCompleted: "गतिविधियां",
        thisWeek: "इस सप्ताह",
        currentStreak: "स्ट्रीक",
        days: "दिन",
        yourDosha: "आपका दोष",
        notTested: "परीक्षण नहीं हुआ",
        ayurvedic: "आयुर्वेदिक प्रकार",
        
        // Expanded Mental Health Questions
        assessmentDesc: "अपनी मानसिक सेहत की व्यापक जांच के लिए इन प्रश्नों के उत्तर दें।",
        question4: "<strong>4.</strong> आप कितनी बार चिंतित या परेशान महसूस करते हैं?",
        question5: "<strong>5.</strong> आपकी भूख कैसी है?",
        question6: "<strong>6.</strong> आप कितनी बार सामाजिक गतिविधियों में शामिल होते हैं?",
        question7: "<strong>7.</strong> क्या आप मूड स्विंग का अनुभव करते हैं?",
        question8: "<strong>8.</strong> आपका ध्यान स्तर कैसा है?",
        question9: "<strong>9.</strong> क्या आप जिम्मेदारियों से अभिभूत महसूस करते हैं?",
        question10: "<strong>10.</strong> आप अपने जीवन से कितने संतुष्ट हैं?",
        veryGood: "बहुत अच्छा",
        good: "अच्छा",
        poor: "खराब",
        veryPoor: "बहुत खराब",
        veryOften: "बहुत अक्सर",
        never: "कभी नहीं",
        excellent: "उत्कृष्ट",
        fair: "ठीक-ठाक",
        verySatisfied: "बहुत संतुष्ट",
        satisfied: "संतुष्ट",
        dissatisfied: "असंतुष्ट",
        veryDissatisfied: "बहुत असंतुष्ट",
        
        // Dosha Assessment
        doshaTitle: "आयुर्वेदिक दोष मूल्यांकन",
        doshaDesc: "अपनी विशेषताओं के आधार पर अपने आयुर्वेदिक शरीर प्रकार (वात, पित्त, या कफ) की खोज करें।",
        doshaQ1: "<strong>1.</strong> आपका शरीर का ढांचा:",
        doshaQ1A: "पतला, हल्का, छोटी हड्डियां",
        doshaQ1B: "मध्यम, सामान्य निर्माण",
        doshaQ1C: "बड़ा, भारी, ठोस निर्माण",
        doshaQ2: "<strong>2.</strong> आपकी त्वचा का प्रकार:",
        doshaQ2A: "शुष्क, खुरदरी, ठंडी",
        doshaQ2B: "गर्म, तैलीय, जलन की प्रवृत्ति",
        doshaQ2C: "मोटी, नम, चिकनी",
        doshaQ3: "<strong>3.</strong> आपकी भूख आमतौर पर:",
        doshaQ3A: "परिवर्तनशील, अनियमित",
        doshaQ3B: "मजबूत, भोजन नहीं छोड़ सकते",
        doshaQ3C: "स्थिर, आसानी से भोजन छोड़ सकते हैं",
        doshaQ4: "<strong>4.</strong> आपकी ऊर्जा स्तर:",
        doshaQ4A: "झटकों में आती है, जल्दी थक जाते हैं",
        doshaQ4B: "मध्यम, सुसंगत",
        doshaQ4C: "स्थिर, अच्छी सहनशक्ति",
        doshaQ5: "<strong>5.</strong> तनाव के तहत, आप:",
        doshaQ5A: "चिंतित और परेशान हो जाते हैं",
        doshaQ5B: "चिड़चिड़े और गुस्सैल हो जाते हैं",
        doshaQ5C: "अंतर्मुखी और सुस्त हो जाते हैं",
        doshaQ6: "<strong>6.</strong> आपका नींद पैटर्न:",
        doshaQ6A: "हल्की, बाधित, 5-6 घंटे",
        doshaQ6B: "मध्यम, 6-8 घंटे",
        doshaQ6C: "गहरी, लंबी, 8+ घंटे",
        doshaQ7: "<strong>7.</strong> आपका सीखने का तरीका:",
        doshaQ7A: "जल्दी सीखते हैं, जल्दी भूल जाते हैं",
        doshaQ7B: "तेज, केंद्रित शिक्षार्थी",
        doshaQ7C: "धीरे सीखते हैं, कभी नहीं भूलते",
        doshaQ8: "<strong>8.</strong> आपकी शरीर तापमान पसंद:",
        doshaQ8A: "गर्म पसंद, ठंड/हवा नापसंद",
        doshaQ8B: "ठंडा पसंद, गर्मी नापसंद",
        doshaQ8C: "गर्म पसंद, ठंड/नमी नापसंद",
        submitDoshaBtn: "मेरा दोष प्रकार प्राप्त करें",
        
        // Mood Tracker
        moodTrackerTitle: "7-दिवसीय मूड ट्रैकर",
        moodTrackerDesc: "पैटर्न की पहचान करने और भावनात्मक स्वास्थ्य में सुधार के लिए अपने दैनिक मूड को ट्रैक करें।",
        todayMood: "आज आप कैसा महसूस कर रहे हैं?",
        avgMood: "औसत मूड",
        bestDay: "सर्वश्रेष्ठ दिन",
        moodTrend: "रुझान",
        
        // Sleep Logger
        sleepTitle: "नींद गुणवत्ता लॉगर",
        sleepDesc: "आराम की गुणवत्ता में सुधार के लिए अपनी नींद को ट्रैक करें।",
        sleepHours: "सोए घंटे:",
        sleepQuality: "गुणवत्ता (1-5):",
        logSleepBtn: "नींद लॉग करें",
        sleepHistory: "हाल का नींद लॉग",
        noSleepData: "अभी तक कोई नींद डेटा लॉग नहीं हुआ।",
        
        // Water Tracker
        waterTitle: "दैनिक पानी सेवन ट्रैकर",
        waterDesc: "हाइड्रेटेड रहें! अपने दैनिक पानी की खपत को ट्रैक करें (लक्ष्य: 8 ग्लास)।",
        addGlass: "ग्लास जोड़ें",
        resetWater: "आज रीसेट करें",
        todayIntake: "आज का सेवन:",
        weeklyAvg: "साप्ताहिक औसत:",
        
        // Stress Relief Exercises
        exercisesTitle: "तनाव मुक्त व्यायाम",
        exercisesDesc: "तनाव और चिंता को तुरंत कम करने के लिए त्वरित व्यायाम।",
        ex1Title: "बॉक्स ब्रीदिंग",
        ex1Desc: "4 सेकंड श्वास लें → 4 सेकंड रोकें → 4 सेकंड छोड़ें → 4 सेकंड रोकें",
        ex2Title: "प्रगतिशील मांसपेशी शिथिलता",
        ex2Desc: "मांसपेशियों के समूहों को व्यवस्थित रूप से तनाव और रिलीज करें",
        ex3Title: "5-4-3-2-1 ग्राउंडिंग",
        ex3Desc: "5 चीजें जो आप देखते हैं, 4 जो सुनते हैं, 3 जो छूते हैं, 2 जो सूंघते हैं, 1 जो चखते हैं",
        ex4Title: "दृश्यावलोकन",
        ex4Desc: "विस्तार से एक शांत, शांतिपूर्ण स्थान की कल्पना करें",
        tryIt: "इसे आजमाएं",
        
        // Affirmations
        affirmationsTitle: "दैनिक प्रतिज्ञान",
        affirmationsDesc: "आपके मानसिक स्वास्थ्य को बढ़ावा देने के लिए सकारात्मक कथन।",
        affirmationDefault: "मैं जो भी आए उसे संभालने में सक्षम हूं।",
        newAffirmation: "नया प्रतिज्ञान"
    }
};

let currentLanguage = 'en';

// ============================================
// LANGUAGE LOCALIZATION - NEW FEATURE 3
// ============================================
function switchLanguage(lang) {
    currentLanguage = lang;
    const elements = document.querySelectorAll('[data-translate]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang][key]) {
            element.innerHTML = translations[lang][key];
        }
    });

    // Update placeholder for goal input
    const goalInput = document.getElementById('goal-input');
    if (goalInput) {
        goalInput.placeholder = translations[lang].goalPlaceholder;
    }

    // Save language preference
    localStorage.setItem('preferredLanguage', lang);
}

// ============================================
// MENTAL HEALTH ASSESSMENT QUIZ (10 QUESTIONS)
// ============================================
function submitQuiz() {
    const questions = ['q1', 'q2', 'q3', 'q4', 'q5', 'q6', 'q7', 'q8', 'q9', 'q10'];
    const answers = [];
    
    // Check if all questions are answered
    for (let q of questions) {
        const answer = document.querySelector(`input[name="${q}"]:checked`);
        if (!answer) {
            showResult('quiz-result', 'Please answer all 10 questions!', 'warning');
            return;
        }
        answers.push(parseInt(answer.value));
    }
    
    const score = answers.reduce((sum, val) => sum + val, 0);
    const maxScore = 40; // 10 questions x 4 points max
    const percentage = (score / maxScore) * 100;
    
    let message = '';
    let type = '';
    
    if (percentage >= 75) {
        message = '✨ Excellent! Your mental wellness appears to be very strong. You demonstrate great emotional balance and healthy coping mechanisms. Keep up the excellent practices!';
        type = 'success';
    } else if (percentage >= 60) {
        message = '👍 Good! Your mental health is fairly stable. You have a solid foundation of wellness. Consider incorporating more relaxation techniques like meditation or yoga to further enhance your wellbeing.';
        type = 'success';
    } else if (percentage >= 40) {
        message = '⚠️ Moderate. You may be experiencing some challenges with your mental wellness. Consider implementing stress management techniques, improving sleep habits, and engaging in regular physical activity. Our wellness resources can help!';
        type = 'warning';
    } else {
        message = '🔴 Attention needed. Your responses indicate you may benefit significantly from professional support. Please consider speaking with a mental health professional. NIMHANS 24/7 Helpline: 080-46110007. Remember, seeking help is a sign of strength!';
        type = 'danger';
    }
    
    showResult('quiz-result', message, type);
    saveToHistory('Mental Health Assessment', `Score: ${score}/${maxScore} (${percentage.toFixed(1)}%) - ${message.substring(0, 50)}...`);
    updateWellnessScore();
}

// ============================================
// AYURVEDIC DOSHA ASSESSMENT
// ============================================
const doshaInfo = window.doshaInfo = {
    vata: {
        name: 'Vata',
        icon: '💨',
        element: 'Air + Space',
        characteristics: [
            'Creative and energetic',
            'Quick thinking and adaptable',
            'Prone to anxiety when imbalanced',
            'Benefits from routine and warmth',
            'Thrives with grounding practices'
        ],
        recommendations: [
            'Establish regular sleep schedule',
            'Practice grounding yoga and meditation',
            'Eat warm, nourishing foods',
            'Avoid excessive stimulation',
            'Stay warm and avoid cold weather'
        ]
    },
    pitta: {
        name: 'Pitta',
        icon: '🔥',
        element: 'Fire + Water',
        characteristics: [
            'Intelligent and focused',
            'Strong digestion and metabolism',
            'Natural leadership qualities',
            'Can become irritable under stress',
            'Ambitious and competitive'
        ],
        recommendations: [
            'Practice cooling activities (swimming)',
            'Avoid overheating and excessive sun',
            'Eat cooling foods (fruits, vegetables)',
            'Practice patience and relaxation',
            'Avoid spicy and fried foods'
        ]
    },
    kapha: {
        name: 'Kapha',
        icon: '🌊',
        element: 'Earth + Water',
        characteristics: [
            'Calm and steady temperament',
            'Strong endurance and stamina',
            'Naturally compassionate',
            'May become lethargic when imbalanced',
            'Excellent long-term memory'
        ],
        recommendations: [
            'Engage in vigorous exercise',
            'Wake up early and stay active',
            'Eat light, warm, spicy foods',
            'Avoid excessive sleep and rest',
            'Seek variety and stimulation'
        ]
    }
};

function submitDosha() {
    const questions = ['d1', 'd2', 'd3', 'd4', 'd5', 'd6', 'd7', 'd8'];
    const doshaScores = { vata: 0, pitta: 0, kapha: 0 };
    
    // Check if all questions are answered
    for (let q of questions) {
        const answer = document.querySelector(`input[name="${q}"]:checked`);
        if (!answer) {
            showResult('dosha-result', 'Please answer all 8 questions to determine your dosha!', 'warning');
            return;
        }
        doshaScores[answer.value]++;
    }
    
    // Find dominant dosha
    let dominantDosha = 'vata';
    let maxScore = doshaScores.vata;
    
    if (doshaScores.pitta > maxScore) {
        dominantDosha = 'pitta';
        maxScore = doshaScores.pitta;
    }
    if (doshaScores.kapha > maxScore) {
        dominantDosha = 'kapha';
        maxScore = doshaScores.kapha;
    }
    
    const dosha = doshaInfo[dominantDosha];
    
    // Create detailed result HTML
    let resultHTML = `
        <h3>${dosha.icon} Your Dominant Dosha: ${dosha.name}</h3>
        <p style="font-size: 1.1rem; margin: 1rem 0;"><strong>Element:</strong> ${dosha.element}</p>
        
        <div style="text-align: left; margin: 1rem 0;">
            <h4 style="margin-bottom: 0.5rem;">✨ Key Characteristics:</h4>
            <ul class="dosha-characteristics">
                ${dosha.characteristics.map(char => `<li>${char}</li>`).join('')}
            </ul>
        </div>
        
        <div style="text-align: left; margin: 1rem 0;">
            <h4 style="margin-bottom: 0.5rem;">🌿 Recommendations:</h4>
            <ul class="dosha-characteristics">
                ${dosha.recommendations.map(rec => `<li>${rec}</li>`).join('')}
            </ul>
        </div>
        
        <p style="margin-top: 1.5rem; font-size: 0.9rem; opacity: 0.9;">
            <em>Score: Vata ${doshaScores.vata}, Pitta ${doshaScores.pitta}, Kapha ${doshaScores.kapha}</em>
        </p>
    `;
    
    const resultBox = document.getElementById('dosha-result');
    resultBox.innerHTML = resultHTML;
    resultBox.className = 'result-box dosha-result-box show';
    
    // Update dashboard
    document.getElementById('dosha-type').textContent = dosha.name;
    document.getElementById('dosha-icon').textContent = dosha.icon;
    localStorage.setItem('userDosha', dominantDosha);
    
    saveToHistory('Dosha Assessment', `Your dosha: ${dosha.name} ${dosha.icon}`);
    updateWellnessScore();
}

// ============================================
// BMI CALCULATOR
// ============================================
function calculateBMI() {
    const height = parseFloat(document.getElementById('height').value);
    const weight = parseFloat(document.getElementById('weight').value);

    if (!height || !weight || height <= 0 || weight <= 0) {
        showResult('bmi-result', 'Please enter valid height and weight values!', 'warning');
        return;
    }

    const heightInMeters = height / 100;
    const bmi = (weight / (heightInMeters * heightInMeters)).toFixed(2);

    let category = '';
    let type = '';

    if (bmi < 18.5) {
        category = 'Underweight';
        type = 'warning';
    } else if (bmi >= 18.5 && bmi < 25) {
        category = 'Normal weight';
        type = 'success';
    } else if (bmi >= 25 && bmi < 30) {
        category = 'Overweight';
        type = 'warning';
    } else {
        category = 'Obese';
        type = 'danger';
    }

    const message = `Your BMI is <strong>${bmi}</strong> - Category: <strong>${category}</strong>`;
    showResult('bmi-result', message, type);
    saveToHistory('BMI Calculation', `BMI: ${bmi} (${category})`);
}

// ============================================
// MOOD TRACKER WITH CHART
// ============================================
function trackMood(mood) {
    const today = new Date().toDateString();
    const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');
    
    moodData[today] = parseInt(mood);
    localStorage.setItem('moodData', JSON.stringify(moodData));
    
    // Visual feedback
    document.querySelectorAll('.mood-btn').forEach(btn => btn.classList.remove('selected'));
    event.target.closest('.mood-btn').classList.add('selected');
    
    saveToHistory('Mood Logged', `Mood: ${getMoodEmoji(mood)} (${mood}/5)`);
    updateMoodChart();
    updateMoodStats();
    updateWellnessScore();
}

function getMoodEmoji(mood) {
    const emojis = { 1: '😢', 2: '😟', 3: '😐', 4: '😊', 5: '🤩' };
    return emojis[mood] || '😐';
}

function updateMoodChart() {
    const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');
    const canvas = document.getElementById('mood-chart-canvas');
    const ctx = canvas.getContext('2d');
    
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Get last 7 days of data
    const last7Days = [];
    const today = new Date();
    
    for (let i = 6; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(today.getDate() - i);
        const dateStr = date.toDateString();
        const mood = moodData[dateStr] || 0;
        last7Days.push({ date: dateStr, mood, label: date.toLocaleDateString('en-US', { weekday: 'short' }) });
    }
    
    // Draw chart
    const padding = 40;
    const chartWidth = canvas.width - padding * 2;
    const chartHeight = canvas.height - padding * 2;
    const barWidth = chartWidth / 7;
    
    // Draw axes
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, canvas.height - padding);
    ctx.lineTo(canvas.width - padding, canvas.height - padding);
    ctx.stroke();
    
    // Draw bars and labels
    last7Days.forEach((day, index) => {
        const x = padding + index * barWidth + barWidth * 0.15;
        const barHeight = (day.mood / 5) * chartHeight;
        const y = canvas.height - padding - barHeight;
        
        // Draw bar
        const gradient = ctx.createLinearGradient(0, y, 0, canvas.height - padding);
        gradient.addColorStop(0, '#6366f1');
        gradient.addColorStop(1, '#8b5cf6');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, barWidth * 0.7, barHeight);
        
        // Draw mood value
        if (day.mood > 0) {
            ctx.fillStyle = '#1f2937';
            ctx.font = 'bold 16px Arial';
            ctx.textAlign = 'center';
            ctx.fillText(day.mood, x + barWidth * 0.35, y - 5);
        }
        
        // Draw day label
        ctx.fillStyle = '#6b7280';
        ctx.font = '12px Arial';
        ctx.fillText(day.label, x + barWidth * 0.35, canvas.height - padding + 20);
    });
    
    // Draw y-axis labels
    ctx.fillStyle = '#6b7280';
    ctx.font = '12px Arial';
    ctx.textAlign = 'right';
    for (let i = 1; i <= 5; i++) {
        const y = canvas.height - padding - (i / 5) * chartHeight;
        ctx.fillText(i, padding - 10, y + 5);
    }
}

function updateMoodStats() {
    const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');
    const values = Object.values(moodData).filter(v => v > 0);
    
    if (values.length === 0) {
        document.getElementById('avg-mood').textContent = '-';
        document.getElementById('best-day').textContent = '-';
        document.getElementById('mood-trend').textContent = '-';
        return;
    }
    
    // Average mood
    const avg = (values.reduce((sum, v) => sum + v, 0) / values.length).toFixed(1);
    document.getElementById('avg-mood').textContent = `${getMoodEmoji(Math.round(avg))} ${avg}/5`;
    
    // Best day
    const entries = Object.entries(moodData);
    const bestEntry = entries.reduce((best, current) => {
        return current[1] > best[1] ? current : best;
    }, ['', 0]);
    
    if (bestEntry[1] > 0) {
        const bestDate = new Date(bestEntry[0]);
        document.getElementById('best-day').textContent = bestDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
    }
    
    // Trend
    const recent = values.slice(-3);
    if (recent.length >= 2) {
        const trend = recent[recent.length - 1] - recent[0];
        document.getElementById('mood-trend').textContent = trend > 0 ? '📈 Improving' : trend < 0 ? '📉 Declining' : '➡️ Stable';
    }
}

// ============================================
// SLEEP QUALITY LOGGER
// ============================================
function logSleep() {
    const hours = parseFloat(document.getElementById('sleep-hours').value);
    const quality = parseInt(document.getElementById('sleep-quality').value);
    
    if (!hours || hours <= 0 || hours > 24) {
        alert('Please enter valid sleep hours (0-24)');
        return;
    }
    
    const sleepLog = JSON.parse(localStorage.getItem('sleepLog') || '[]');
    const entry = {
        date: new Date().toLocaleDateString(),
        hours: hours,
        quality: quality,
        timestamp: new Date().toISOString()
    };
    
    sleepLog.unshift(entry);
    
    // Keep only last 14 entries
    if (sleepLog.length > 14) {
        sleepLog.pop();
    }
    
    localStorage.setItem('sleepLog', JSON.stringify(sleepLog));
    
    // Clear inputs
    document.getElementById('sleep-hours').value = '';
    document.getElementById('sleep-quality').value = '3';
    
    saveToHistory('Sleep Logged', `${hours}h, Quality: ${quality}/5`);
    displaySleepHistory();
    updateWellnessScore();
}

function displaySleepHistory() {
    const sleepLog = JSON.parse(localStorage.getItem('sleepLog') || '[]');
    const container = document.getElementById('sleep-entries');
    
    if (sleepLog.length === 0) {
        container.innerHTML = '<p data-translate="noSleepData">No sleep data logged yet.</p>';
        return;
    }
    
    let html = '';
    sleepLog.slice(0, 7).forEach(entry => {
        const stars = '⭐'.repeat(entry.quality);
        html += `
            <div class="sleep-entry">
                <div class="sleep-entry-info">
                    <strong>${entry.date}</strong><br>
                    <span>${entry.hours} hours</span>
                </div>
                <div class="sleep-entry-quality" title="Quality: ${entry.quality}/5">${stars}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

// ============================================
// WATER INTAKE TRACKER
// ============================================
function addWater() {
    const today = new Date().toDateString();
    const waterData = JSON.parse(localStorage.getItem('waterData') || '{}');
    
    if (!waterData[today]) {
        waterData[today] = 0;
    }
    
    if (waterData[today] < 8) {
        waterData[today]++;
        localStorage.setItem('waterData', JSON.stringify(waterData));
        updateWaterDisplay();
        
        if (waterData[today] === 8) {
            setTimeout(() => {
                alert('🎉 Congratulations! You\'ve reached your daily water goal!');
            }, 300);
            saveToHistory('Water Goal', 'Completed 8 glasses!');
        }
    }
    
    updateWellnessScore();
}

function resetWater() {
    const today = new Date().toDateString();
    const waterData = JSON.parse(localStorage.getItem('waterData') || '{}');
    waterData[today] = 0;
    localStorage.setItem('waterData', JSON.stringify(waterData));
    updateWaterDisplay();
}

function updateWaterDisplay() {
    const today = new Date().toDateString();
    const waterData = JSON.parse(localStorage.getItem('waterData') || '{}');
    const count = waterData[today] || 0;
    
    // Update visual
    document.getElementById('water-count').textContent = `${count}/8`;
    const percentage = (count / 8) * 100;
    document.getElementById('water-fill').style.height = `${percentage}%`;
    
    // Update stats
    document.getElementById('water-ml').textContent = count * 250; // 250ml per glass
    
    // Calculate weekly average
    const values = Object.values(waterData);
    if (values.length > 0) {
        const avg = (values.reduce((sum, v) => sum + v, 0) / values.length).toFixed(1);
        document.getElementById('water-avg').textContent = avg;
    } else {
        document.getElementById('water-avg').textContent = '0';
    }
}

// ============================================
// STRESS RELIEF EXERCISES
// ============================================
function startExercise(type) {
    const exercises = {
        box: {
            title: 'Box Breathing',
            steps: [
                '💨 Inhale deeply through your nose for 4 seconds',
                '⏸️ Hold your breath for 4 seconds',
                '🌬️ Exhale slowly through your mouth for 4 seconds',
                '⏸️ Hold empty lungs for 4 seconds',
                '🔁 Repeat this cycle 4-5 times'
            ]
        },
        pmr: {
            title: 'Progressive Muscle Relaxation',
            steps: [
                '👊 Tense your fists for 5 seconds, then release',
                '💪 Tense your arms for 5 seconds, then release',
                '😤 Scrunch your face for 5 seconds, then release',
                '👆 Tense your shoulders for 5 seconds, then release',
                '🦵 Continue with legs, feet, and each muscle group'
            ]
        },
        grounding: {
            title: '5-4-3-2-1 Grounding Technique',
            steps: [
                '👁️ Name 5 things you can see around you',
                '👂 Name 4 things you can hear right now',
                '✋ Name 3 things you can touch',
                '👃 Name 2 things you can smell',
                '👅 Name 1 thing you can taste'
            ]
        },
        visualization: {
            title: 'Peaceful Place Visualization',
            steps: [
                '😌 Close your eyes and take 3 deep breaths',
                '🏖️ Imagine your ideal peaceful place',
                '🌈 Visualize the colors, sounds, and smells',
                '💆 Feel the sensations of being there',
                '✨ Stay in this visualization for 2-3 minutes'
            ]
        }
    };
    
    const exercise = exercises[type];
    if (!exercise) return;
    
    let instructions = `<strong>${exercise.title}</strong><br><br>`;
    instructions += exercise.steps.map((step, i) => `${i + 1}. ${step}`).join('<br>');
    instructions += '<br><br>Take your time and breathe deeply throughout.';
    
    alert(instructions.replace(/<br>/g, '\n').replace(/<\/?strong>/g, ''));
    saveToHistory('Exercise Completed', exercise.title);
    updateWellnessScore();
}

// ============================================
// DAILY AFFIRMATIONS
// ============================================
const affirmations = {
    en: [
        "I am capable of handling whatever comes my way.",
        "I choose to focus on what I can control.",
        "My mental health is a priority.",
        "I am worthy of love and respect.",
        "Every day, I am growing stronger.",
        "I release what I cannot change.",
        "I am grateful for this moment.",
        "My challenges help me grow.",
        "I trust in my ability to overcome obstacles.",
        "I deserve peace and happiness.",
        "I am enough, just as I am.",
        "I choose positivity and joy.",
        "My mind is calm and clear.",
        "I am proud of my progress.",
        "I embrace change with courage.",
        "I am resilient and strong.",
        "I forgive myself and others.",
        "I create my own happiness.",
        "I am in charge of my thoughts.",
        "I celebrate my small victories."
    ],
    hi: [
        "मैं जो भी आए उसे संभालने में सक्षम हूं।",
        "मैं उस पर ध्यान केंद्रित करता हूं जिसे मैं नियंत्रित कर सकता हूं।",
        "मेरा मानसिक स्वास्थ्य एक प्राथमिकता है।",
        "मैं प्यार और सम्मान के योग्य हूं।",
        "हर दिन, मैं मजबूत हो रहा हूं।",
        "मैं वह छोड़ देता हूं जिसे मैं बदल नहीं सकता।",
        "मैं इस पल के लिए आभारी हूं।",
        "मेरी चुनौतियां मुझे बढ़ने में मदद करती हैं।",
        "मुझे अपनी बाधाओं को दूर करने की क्षमता पर विश्वास है।",
        "मैं शांति और खुशी के योग्य हूं।",
        "मैं जैसा हूं, वैसा ही पर्याप्त हूं।",
        "मैं सकारात्मकता और खुशी चुनता हूं।",
        "मेरा दिमाग शांत और स्पष्ट है।",
        "मुझे अपनी प्रगति पर गर्व है।",
        "मैं साहस के साथ परिवर्तन को गले लगाता हूं।",
        "मैं लचीला और मजबूत हूं।",
        "मैं खुद को और दूसरों को माफ करता हूं।",
        "मैं अपनी खुशी बनाता हूं।",
        "मैं अपने विचारों का प्रभारी हूं।",
        "मैं अपनी छोटी जीत मनाता हूं।"
    ]
};

function showNewAffirmation() {
    const affirmationList = affirmations[currentLanguage] || affirmations.en;
    const randomIndex = Math.floor(Math.random() * affirmationList.length);
    const affirmation = affirmationList[randomIndex];
    
    document.getElementById('affirmation-text').textContent = `"${affirmation}"`;
    
    // Save to localStorage for persistence
    localStorage.setItem('lastAffirmation', affirmation);
    localStorage.setItem('lastAffirmationLang', currentLanguage);
}

// ============================================
// WELLNESS SCORE DASHBOARD
// ============================================
function updateWellnessScore() {
    const history = JSON.parse(localStorage.getItem('wellnessHistory') || '[]');
    const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');
    const sleepLog = JSON.parse(localStorage.getItem('sleepLog') || '[]');
    const waterData = JSON.parse(localStorage.getItem('waterData') || '{}');
    const goalProgress = parseInt(localStorage.getItem('goalProgress') || '0');
    
    // Calculate score (out of 100)
    let score = 0;
    
    // History activities (20 points)
    score += Math.min(history.length * 2, 20);
    
    // Mood tracking (20 points)
    const moodValues = Object.values(moodData);
    if (moodValues.length > 0) {
        const avgMood = moodValues.reduce((sum, v) => sum + v, 0) / moodValues.length;
        score += (avgMood / 5) * 20;
    }
    
    // Sleep logging (20 points)
    if (sleepLog.length > 0) {
        const recentSleep = sleepLog.slice(0, 7);
        const avgQuality = recentSleep.reduce((sum, e) => sum + e.quality, 0) / recentSleep.length;
        score += (avgQuality / 5) * 20;
    }
    
    // Water intake (20 points)
    const today = new Date().toDateString();
    const todayWater = waterData[today] || 0;
    score += (todayWater / 8) * 20;
    
    // Goal progress (20 points)
    score += (goalProgress / 100) * 20;
    
    document.getElementById('overall-score').textContent = Math.round(score);
    
    // Update activities count (last 7 days)
    const oneWeekAgo = new Date();
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7);
    const recentActivities = history.filter(item => {
        const itemDate = new Date(item.timestamp);
        return itemDate >= oneWeekAgo;
    });
    document.getElementById('activities-count').textContent = recentActivities.length;
    
    // Update streak
    updateStreakCount();
}

function updateStreakCount() {
    const history = JSON.parse(localStorage.getItem('wellnessHistory') || '[]');
    
    if (history.length === 0) {
        document.getElementById('streak-count').textContent = '0';
        return;
    }
    
    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    // Check for consecutive days
    for (let i = 0; i < 30; i++) {
        const checkDate = new Date(today);
        checkDate.setDate(today.getDate() - i);
        const dateStr = checkDate.toDateString();
        
        const hasActivity = history.some(item => {
            const itemDate = new Date(item.timestamp);
            return itemDate.toDateString() === dateStr;
        });
        
        if (hasActivity) {
            streak++;
        } else if (i > 0) {
            break; // Streak broken
        }
    }
    
    document.getElementById('streak-count').textContent = streak;
}

// ============================================
// GUIDED ZEN TIMER - NEW FEATURE 1
// ============================================
let timerInterval = null;
let breathingInterval = null;
let timeRemaining = 300; // 5 minutes in seconds
let isTimerRunning = false;
let breathingPhase = 0; // 0: inhale, 1: hold, 2: exhale

function startTimer() {
    if (isTimerRunning) return;
    
    isTimerRunning = true;
    document.getElementById('start-timer').disabled = true;
    
    // Start countdown timer
    timerInterval = setInterval(() => {
        if (timeRemaining > 0) {
            timeRemaining--;
            updateTimerDisplay();
        } else {
            resetTimer();
            showResult('bmi-result', '✨ Meditation session complete! Well done!', 'success');
        }
    }, 1000);

    // Start breathing cycle
    startBreathingCycle();
}

function pauseTimer() {
    if (!isTimerRunning) return;
    
    isTimerRunning = false;
    document.getElementById('start-timer').disabled = false;
    
    clearInterval(timerInterval);
    clearTimeout(breathingInterval);
    
    const circle = document.getElementById('breathing-circle');
    circle.className = 'breathing-circle';
    
    const instruction = document.getElementById('breathing-instruction');
    instruction.textContent = translations[currentLanguage].breathingReady;
}

function resetTimer() {
    pauseTimer();
    timeRemaining = 300;
    updateTimerDisplay();
    
    const instruction = document.getElementById('breathing-instruction');
    instruction.textContent = translations[currentLanguage].breathingReady;
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.getElementById('timer-display').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function startBreathingCycle() {
    const circle = document.getElementById('breathing-circle');
    const instruction = document.getElementById('breathing-instruction');
    
    function cycleBreathing() {
        if (!isTimerRunning) return;
        
        circle.className = 'breathing-circle';
        
        if (breathingPhase === 0) {
            // Inhale phase
            setTimeout(() => {
                circle.classList.add('inhale');
            }, 100);
            instruction.textContent = translations[currentLanguage].breathingInhale;
            breathingInterval = setTimeout(() => {
                breathingPhase = 1;
                cycleBreathing();
            }, 4000);
        } else if (breathingPhase === 1) {
            // Hold phase
            setTimeout(() => {
                circle.classList.add('hold');
            }, 100);
            instruction.textContent = translations[currentLanguage].breathingHold;
            breathingInterval = setTimeout(() => {
                breathingPhase = 2;
                cycleBreathing();
            }, 4000);
        } else {
            // Exhale phase
            setTimeout(() => {
                circle.classList.add('exhale');
            }, 100);
            instruction.textContent = translations[currentLanguage].breathingExhale;
            breathingInterval = setTimeout(() => {
                breathingPhase = 0;
                cycleBreathing();
            }, 6000);
        }
    }
    
    cycleBreathing();
}

// ============================================
// WELLNESS GOAL TRACKER - NEW FEATURE 2
// ============================================
function setGoal() {
    const goalInput = document.getElementById('goal-input');
    const goal = goalInput.value.trim();
    
    if (!goal) {
        alert('Please enter a goal!');
        return;
    }
    
    localStorage.setItem('wellnessGoal', goal);
    localStorage.setItem('goalProgress', '0');
    
    document.getElementById('current-goal').textContent = goal;
    updateProgressBar(0);
    
    goalInput.value = '';
}

function completeTask() {
    const currentProgress = parseInt(localStorage.getItem('goalProgress') || '0');
    const newProgress = Math.min(currentProgress + 20, 100);
    
    localStorage.setItem('goalProgress', newProgress.toString());
    updateProgressBar(newProgress);
    
    if (newProgress === 100) {
        const goal = localStorage.getItem('wellnessGoal') || 'Goal';
        saveToHistory('Goal Completed', goal);
        setTimeout(() => {
            alert('🎉 Congratulations! Goal completed! Setting progress to 0% for next cycle.');
            localStorage.setItem('goalProgress', '0');
            updateProgressBar(0);
        }, 500);
    }
}

function resetProgress() {
    localStorage.setItem('goalProgress', '0');
    updateProgressBar(0);
}

function updateProgressBar(progress) {
    const progressFill = document.getElementById('progress-fill');
    const progressText = document.getElementById('progress-text');
    
    progressFill.style.width = progress + '%';
    progressText.textContent = progress + '%';
}

function loadGoalData() {
    const savedGoal = localStorage.getItem('wellnessGoal');
    const savedProgress = localStorage.getItem('goalProgress') || '0';
    
    if (savedGoal) {
        document.getElementById('current-goal').textContent = savedGoal;
    }
    
    updateProgressBar(parseInt(savedProgress));
}

// ============================================
// UTILITY FUNCTIONS
// ============================================
function showResult(elementId, message, type) {
    const resultBox = document.getElementById(elementId);
    resultBox.innerHTML = message;
    resultBox.className = `result-box show ${type}`;
    
    setTimeout(() => {
        resultBox.classList.remove('show');
    }, 8000);
}

function saveToHistory(title, details) {
    const history = JSON.parse(localStorage.getItem('wellnessHistory') || '[]');
    const timestamp = new Date().toLocaleString();
    
    history.unshift({
        title,
        details,
        timestamp
    });
    
    // Keep only last 10 entries
    if (history.length > 10) {
        history.pop();
    }
    
    localStorage.setItem('wellnessHistory', JSON.stringify(history));
    loadHistory();
}

function loadHistory() {
    const history = JSON.parse(localStorage.getItem('wellnessHistory') || '[]');
    const historyContainer = document.getElementById('progress-history');
    
    if (history.length === 0) {
        historyContainer.innerHTML = `<p data-translate="noHistoryYet">${translations[currentLanguage].noHistoryYet}</p>`;
        return;
    }
    
    let html = '';
    history.forEach(item => {
        html += `
            <div class="history-item">
                <strong>${item.title}</strong><br>
                ${item.details}<br>
                <small style="color: #6b7280;">${item.timestamp}</small>
            </div>
        `;
    });
    
    historyContainer.innerHTML = html;
}

// ============================================
// DOWNLOAD WELLNESS REPORT
// ============================================
function downloadWellnessReport() {
    const history = JSON.parse(localStorage.getItem('wellnessHistory') || '[]');
    const moodData = JSON.parse(localStorage.getItem('moodData') || '{}');
    const sleepLog = JSON.parse(localStorage.getItem('sleepLog') || '[]');
    const waterData = JSON.parse(localStorage.getItem('waterData') || '{}');
    const goalProgress = parseInt(localStorage.getItem('goalProgress') || '0');
    const savedGoal = localStorage.getItem('wellnessGoal') || 'No goal set';
    const savedDosha = localStorage.getItem('userDosha');
    const overallScore = document.getElementById('overall-score').textContent;
    const activitiesCount = document.getElementById('activities-count').textContent;
    const streakCount = document.getElementById('streak-count').textContent;
    
    // Calculate mood average
    const moodValues = Object.values(moodData).filter(v => v > 0);
    const avgMood = moodValues.length > 0 
        ? (moodValues.reduce((sum, v) => sum + v, 0) / moodValues.length).toFixed(1)
        : 'N/A';
    
    // Calculate sleep average
    const avgSleep = sleepLog.length > 0
        ? (sleepLog.reduce((sum, e) => sum + e.hours, 0) / sleepLog.length).toFixed(1)
        : 'N/A';
    
    // Calculate water average
    const waterValues = Object.values(waterData);
    const avgWater = waterValues.length > 0
        ? (waterValues.reduce((sum, v) => sum + v, 0) / waterValues.length).toFixed(1)
        : '0';
    
    // Get dosha info
    let doshaInfo = 'Not Tested';
    if (savedDosha && window.doshaInfo && window.doshaInfo[savedDosha]) {
        doshaInfo = `${window.doshaInfo[savedDosha].icon} ${window.doshaInfo[savedDosha].name}`;
    }
    
    // Create report content
    const reportContent = `
╔════════════════════════════════════════════════════════════════╗
║              MANOSATHI WELLNESS REPORT                         ║
║              Your Health & Wellness Summary                    ║
╚════════════════════════════════════════════════════════════════╝

📅 Report Generated: ${new Date().toLocaleString()}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📊 OVERALL SCORE: ${overallScore}/100

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📈 ACTIVITY SUMMARY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Activities This Week: ${activitiesCount}
Current Streak: ${streakCount} days
Ayurvedic Dosha: ${doshaInfo}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

😊 MOOD TRACKING
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Average Mood: ${avgMood}/5
Total Mood Entries: ${Object.keys(moodData).length}

${Object.entries(moodData).slice(0, 10).map(([date, mood]) => {
    const emoji = { 1: '😢', 2: '😟', 3: '😐', 4: '😊', 5: '🤩' };
    return `${date}: ${emoji[mood] || '😐'} (${mood}/5)`;
}).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

😴 SLEEP LOG
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Average Hours: ${avgSleep} hours
Total Sleep Entries: ${sleepLog.length}

${sleepLog.slice(0, 10).map(e => {
    const stars = '⭐'.repeat(e.quality);
    return `${e.date}: ${e.hours}h ${stars}`;
}).join('\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💧 WATER INTAKE
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Average Daily Intake: ${avgWater} glasses/day
Today's Intake: ${waterData[new Date().toDateString()] || 0}/8 glasses

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎯 WELLNESS GOAL
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Current Goal: ${savedGoal}
Progress: ${goalProgress}%

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

📝 RECENT ACTIVITY HISTORY
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
${history.slice(0, 10).map((item, i) => 
    `${i + 1}. ${item.title}: ${item.details} (${item.timestamp})`
).join('\n\n')}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

💡 RECOMMENDATIONS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
• Maintain your current wellness practices
• Track your mood daily for better insights
• Aim for 7-9 hours of quality sleep
• Drink at least 8 glasses of water daily
• Stay consistent with your wellness goals

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

© 2025 ManoSathi - Empowering wellness through technology

"Your wellness journey is unique. Keep progressing! 🧘‍♀️"
    `.trim();
    
    // Create and download file
    const blob = new Blob([reportContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `manosathi-wellness-report-${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    alert('✅ Wellness Report Downloaded Successfully!');
}

// ============================================
// EVENT LISTENERS & INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('ManoSathi: JavaScript loaded successfully!');
    
    // Language selector
    const languageSelect = document.getElementById('language-select');
    const savedLanguage = localStorage.getItem('preferredLanguage') || 'en';
    languageSelect.value = savedLanguage;
    switchLanguage(savedLanguage);
    
    languageSelect.addEventListener('change', (e) => {
        switchLanguage(e.target.value);
    });

    // Download Report
    document.getElementById('download-report').addEventListener('click', downloadWellnessReport);

    // Mental Health Quiz (10 questions)
    document.getElementById('submit-quiz').addEventListener('click', submitQuiz);

    // BMI Calculator
    document.getElementById('calculate-bmi').addEventListener('click', calculateBMI);
    
    // Dosha Assessment
    document.getElementById('submit-dosha').addEventListener('click', submitDosha);
    
    // Mood Tracker
    document.querySelectorAll('.mood-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            trackMood(this.dataset.mood);
        });
    });
    
    // Sleep Logger
    document.getElementById('log-sleep').addEventListener('click', logSleep);
    
    // Water Tracker
    document.getElementById('add-water').addEventListener('click', addWater);
    document.getElementById('reset-water').addEventListener('click', resetWater);
    
    // Affirmations
    document.getElementById('new-affirmation').addEventListener('click', showNewAffirmation);

    // Zen Timer
    document.getElementById('start-timer').addEventListener('click', startTimer);
    document.getElementById('pause-timer').addEventListener('click', pauseTimer);
    document.getElementById('reset-timer').addEventListener('click', resetTimer);

    // Goal Tracker
    document.getElementById('set-goal').addEventListener('click', setGoal);
    document.getElementById('complete-task').addEventListener('click', completeTask);
    document.getElementById('reset-progress').addEventListener('click', resetProgress);

    // Load saved data and initialize displays
    loadGoalData();
    loadHistory();
    updateMoodChart();
    updateMoodStats();
    displaySleepHistory();
    updateWaterDisplay();
    updateWellnessScore();
    
    // Load saved dosha
    const savedDosha = localStorage.getItem('userDosha');
    if (savedDosha && doshaInfo[savedDosha]) {
        document.getElementById('dosha-type').textContent = doshaInfo[savedDosha].name;
        document.getElementById('dosha-icon').textContent = doshaInfo[savedDosha].icon;
    }
    
    // Load last affirmation
    const lastAffirmation = localStorage.getItem('lastAffirmation');
    const lastLang = localStorage.getItem('lastAffirmationLang');
    if (lastAffirmation && lastLang === currentLanguage) {
        document.getElementById('affirmation-text').textContent = `"${lastAffirmation}"`;
    }
});
