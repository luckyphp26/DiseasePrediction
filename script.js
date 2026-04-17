// ============================================
// SYMPTOMS DATABASE
// ============================================
const symptoms = [
    { id: 'fever', name: 'Fever', icon: 'fa-temperature-high' },
    { id: 'cough', name: 'Cough', icon: 'fa-lungs' },
    { id: 'headache', name: 'Headache', icon: 'fa-head-side-virus' },
    { id: 'fatigue', name: 'Fatigue', icon: 'fa-bed' },
    { id: 'nausea', name: 'Nausea', icon: 'fa-face-frown' },
    { id: 'vomiting', name: 'Vomiting', icon: 'fa-face-tired' },
    { id: 'sore_throat', name: 'Sore Throat', icon: 'fa-comment-medical' },
    { id: 'runny_nose', name: 'Runny Nose', icon: 'fa-droplet' },
    { id: 'body_aches', name: 'Body Aches', icon: 'fa-person-walking-with-cane' },
    { id: 'chills', name: 'Chills', icon: 'fa-snowflake' },
    { id: 'diarrhea', name: 'Diarrhea', icon: 'fa-toilet' },
    { id: 'shortness_breath', name: 'Shortness of Breath', icon: 'fa-wind' },
    { id: 'chest_pain', name: 'Chest Pain', icon: 'fa-heart-pulse' },
    { id: 'dizziness', name: 'Dizziness', icon: 'fa-spinner' },
    { id: 'weight_loss', name: 'Weight Loss', icon: 'fa-weight-scale' },
    { id: 'loss_appetite', name: 'Loss of Appetite', icon: 'fa-utensils' },
    { id: 'skin_rash', name: 'Skin Rash', icon: 'fa-hand-dots' },
    { id: 'joint_pain', name: 'Joint Pain', icon: 'fa-bone' },
    { id: 'sweating', name: 'Excessive Sweating', icon: 'fa-droplet' },
    { id: 'blurred_vision', name: 'Blurred Vision', icon: 'fa-eye' },
    { id: 'frequent_urination', name: 'Frequent Urination', icon: 'fa-person-walking-arrow-loop-left' },
    { id: 'thirst', name: 'Excessive Thirst', icon: 'fa-glass-water' },
    { id: 'numbness', name: 'Numbness/Tingling', icon: 'fa-hand' },
    { id: 'anxiety', name: 'Anxiety', icon: 'fa-brain' },
    { id: 'insomnia', name: 'Insomnia', icon: 'fa-moon' }
];

// ============================================
// DISEASE DATABASE WITH RULES
// ============================================
const diseases = {
    flu: {
        name: 'Influenza (Flu)',
        icon: 'fa-virus',
        symptoms: ['fever', 'cough', 'body_aches', 'fatigue', 'chills', 'headache'],
        minMatch: 3,
        causes: [
            'Influenza viruses (Type A, B, or C)',
            'Airborne transmission through droplets',
            'Contact with contaminated surfaces',
            'Weakened immune system'
        ],
        precautions: [
            'Get annual flu vaccination',
            'Wash hands frequently with soap',
            'Avoid close contact with sick individuals',
            'Cover mouth and nose when coughing or sneezing',
            'Stay home when feeling unwell'
        ],
        actions: [
            'Rest and stay hydrated',
            'Take over-the-counter fever reducers',
            'Use antiviral medications if prescribed',
            'Monitor symptoms for worsening',
            'Consult a doctor if symptoms persist beyond a week'
        ]
    },
    cold: {
        name: 'Common Cold',
        icon: 'fa-head-side-cough',
        symptoms: ['runny_nose', 'sore_throat', 'cough', 'headache', 'fatigue'],
        minMatch: 3,
        causes: [
            'Rhinoviruses (most common)',
            'Coronavirus and respiratory syncytial virus',
            'Airborne transmission',
            'Hand-to-face contact after touching contaminated surfaces'
        ],
        precautions: [
            'Wash hands regularly',
            'Avoid touching face with unwashed hands',
            'Maintain distance from infected individuals',
            'Disinfect commonly touched surfaces',
            'Get adequate sleep and nutrition'
        ],
        actions: [
            'Rest and drink plenty of fluids',
            'Use saline nasal drops for congestion',
            'Gargle with warm salt water for sore throat',
            'Take over-the-counter cold medications',
            'Use a humidifier to ease breathing'
        ]
    },
    migraine: {
        name: 'Migraine',
        icon: 'fa-bolt',
        symptoms: ['headache', 'nausea', 'blurred_vision', 'dizziness', 'fatigue'],
        minMatch: 2,
        causes: [
            'Hormonal changes',
            'Stress and anxiety',
            'Certain foods and drinks (alcohol, caffeine)',
            'Sleep disturbances',
            'Environmental factors (bright lights, strong smells)'
        ],
        precautions: [
            'Identify and avoid personal triggers',
            'Maintain regular sleep schedule',
            'Stay hydrated and eat regular meals',
            'Practice stress management techniques',
            'Limit screen time and blue light exposure'
        ],
        actions: [
            'Rest in a dark, quiet room',
            'Apply cold compress to forehead',
            'Take prescribed migraine medication',
            'Stay hydrated',
            'Consult neurologist for frequent migraines'
        ]
    },
    gastroenteritis: {
        name: 'Gastroenteritis (Stomach Flu)',
        icon: 'fa-bacteria',
        symptoms: ['nausea', 'vomiting', 'diarrhea', 'fever', 'body_aches', 'loss_appetite'],
        minMatch: 3,
        causes: [
            'Viral infections (norovirus, rotavirus)',
            'Bacterial infections (E. coli, Salmonella)',
            'Contaminated food or water',
            'Person-to-person contact'
        ],
        precautions: [
            'Practice good hand hygiene',
            'Cook food thoroughly',
            'Avoid raw or undercooked foods',
            'Drink clean, purified water',
            'Disinfect contaminated surfaces'
        ],
        actions: [
            'Stay hydrated with oral rehydration solutions',
            'Rest and avoid solid foods initially',
            'Gradually introduce bland foods (BRAT diet)',
            'Avoid dairy, caffeine, and fatty foods',
            'Seek medical attention if symptoms are severe'
        ]
    },
    diabetes: {
        name: 'Diabetes Symptoms',
        icon: 'fa-droplet',
        symptoms: ['fatigue', 'weight_loss', 'frequent_urination', 'thirst', 'blurred_vision', 'numbness'],
        minMatch: 3,
        causes: [
            'Insulin resistance (Type 2)',
            'Autoimmune destruction of insulin-producing cells (Type 1)',
            'Genetic factors',
            'Obesity and sedentary lifestyle',
            'Poor diet habits'
        ],
        precautions: [
            'Maintain healthy body weight',
            'Exercise regularly (at least 150 minutes/week)',
            'Follow a balanced, low-sugar diet',
            'Monitor blood sugar levels regularly',
            'Attend regular health checkups'
        ],
        actions: [
            'Consult an endocrinologist immediately',
            'Get blood glucose and HbA1c tests',
            'Follow prescribed medication regimen',
            'Monitor carbohydrate intake',
            'Check feet daily for any wounds or infections'
        ]
    },
    anxiety_disorder: {
        name: 'Anxiety Disorder',
        icon: 'fa-brain',
        symptoms: ['anxiety', 'insomnia', 'fatigue', 'headache', 'chest_pain', 'dizziness', 'sweating'],
        minMatch: 3,
        causes: [
            'Chronic stress',
            'Traumatic experiences',
            'Genetic predisposition',
            'Brain chemistry imbalances',
            'Medical conditions or medications'
        ],
        precautions: [
            'Practice regular relaxation techniques',
            'Maintain consistent sleep schedule',
            'Limit caffeine and alcohol intake',
            'Exercise regularly',
            'Build a strong support network'
        ],
        actions: [
            'Practice deep breathing exercises',
            'Consider cognitive behavioral therapy (CBT)',
            'Consult a mental health professional',
            'Maintain a symptom journal',
            'Explore meditation and mindfulness apps'
        ]
    },
    covid19: {
        name: 'COVID-19 (Suspected)',
        icon: 'fa-virus-covid',
        symptoms: ['fever', 'cough', 'shortness_breath', 'fatigue', 'body_aches', 'loss_appetite', 'sore_throat'],
        minMatch: 4,
        causes: [
            'SARS-CoV-2 virus infection',
            'Airborne transmission through respiratory droplets',
            'Close contact with infected individuals',
            'Touching contaminated surfaces'
        ],
        precautions: [
            'Get vaccinated and boosted',
            'Wear masks in crowded places',
            'Maintain physical distancing',
            'Practice frequent hand hygiene',
            'Ensure good ventilation indoors'
        ],
        actions: [
            'Self-isolate immediately',
            'Get tested (PCR or rapid antigen)',
            'Monitor oxygen levels if possible',
            'Stay hydrated and rest',
            'Seek emergency care if breathing difficulties worsen'
        ]
    },
    arthritis: {
        name: 'Arthritis',
        icon: 'fa-bone',
        symptoms: ['joint_pain', 'fatigue', 'body_aches', 'numbness', 'skin_rash'],
        minMatch: 2,
        causes: [
            'Wear and tear of cartilage (Osteoarthritis)',
            'Autoimmune response (Rheumatoid arthritis)',
            'Infections',
            'Metabolic abnormalities',
            'Genetic factors'
        ],
        precautions: [
            'Maintain healthy weight to reduce joint stress',
            'Exercise regularly with low-impact activities',
            'Protect joints from injury',
            'Eat anti-inflammatory foods',
            'Avoid repetitive joint strain'
        ],
        actions: [
            'Apply heat or cold packs to affected joints',
            'Take anti-inflammatory medications as prescribed',
            'Consider physical therapy',
            'Use assistive devices if needed',
            'Consult a rheumatologist for proper diagnosis'
        ]
    },
    allergic_reaction: {
        name: 'Allergic Reaction',
        icon: 'fa-allergies',
        symptoms: ['skin_rash', 'runny_nose', 'shortness_breath', 'nausea', 'dizziness'],
        minMatch: 2,
        causes: [
            'Food allergens (nuts, shellfish, eggs)',
            'Environmental allergens (pollen, dust, mold)',
            'Insect stings',
            'Medications',
            'Latex or other materials'
        ],
        precautions: [
            'Identify and avoid known allergens',
            'Carry emergency epinephrine if prescribed',
            'Wear medical alert bracelet',
            'Read food labels carefully',
            'Keep indoor environment clean'
        ],
        actions: [
            'Take antihistamines for mild reactions',
            'Use epinephrine for severe reactions (anaphylaxis)',
            'Seek emergency medical help for severe symptoms',
            'Apply calamine lotion for skin reactions',
            'Consult an allergist for testing'
        ]
    }
};

// ============================================
// DOM ELEMENTS
// ============================================
const symptomsGrid = document.getElementById('symptomsGrid');
const selectedTags = document.getElementById('selectedTags');
const symptomCount = document.getElementById('symptomCount');
const clearBtn = document.getElementById('clearBtn');
const predictBtn = document.getElementById('predictBtn');
const symptomForm = document.getElementById('symptomForm');
const loadingContainer = document.getElementById('loadingContainer');
const resultsContainer = document.getElementById('resultsContainer');
const progressBar = document.getElementById('progressBar');
const newPredictionBtn = document.getElementById('newPredictionBtn');
const printResultBtn = document.getElementById('printResultBtn');
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

// Chatbot elements
const chatbotToggle = document.getElementById('chatbotToggle');
const chatbotContainer = document.getElementById('chatbotContainer');
const chatbotClose = document.getElementById('chatbotClose');
const chatInput = document.getElementById('chatInput');
const chatSendBtn = document.getElementById('chatSendBtn');
const chatbotMessages = document.getElementById('chatbotMessages');

// Modal elements
const loginBtn = document.getElementById('loginBtn');
const loginModal = document.getElementById('loginModal');
const modalClose = document.getElementById('modalClose');
const tabBtns = document.querySelectorAll('.tab-btn');

// Selected symptoms array
let selectedSymptoms = [];

// ============================================
// INITIALIZE SYMPTOMS GRID
// ============================================
function initializeSymptomsGrid() {
    symptomsGrid.innerHTML = symptoms.map(symptom => `
        <div class="symptom-item">
            <input type="checkbox" id="${symptom.id}" value="${symptom.id}">
            <label for="${symptom.id}" class="symptom-label">
                <i class="fas ${symptom.icon}"></i>
                <span>${symptom.name}</span>
            </label>
        </div>
    `).join('');

    // Add event listeners to checkboxes
    const checkboxes = symptomsGrid.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', handleSymptomChange);
    });
}

// ============================================
// SYMPTOM SELECTION HANDLING
// ============================================
function handleSymptomChange(e) {
    const symptomId = e.target.value;
    const symptom = symptoms.find(s => s.id === symptomId);

    if (e.target.checked) {
        if (!selectedSymptoms.includes(symptomId)) {
            selectedSymptoms.push(symptomId);
        }
    } else {
        selectedSymptoms = selectedSymptoms.filter(s => s !== symptomId);
    }

    updateSelectedTags();
}

function updateSelectedTags() {
    symptomCount.textContent = selectedSymptoms.length;
    
    if (selectedSymptoms.length === 0) {
        selectedTags.innerHTML = '<span style="color: var(--gray-400);">No symptoms selected</span>';
        return;
    }

    selectedTags.innerHTML = selectedSymptoms.map(symptomId => {
        const symptom = symptoms.find(s => s.id === symptomId);
        return `
            <span class="symptom-tag">
                ${symptom.name}
                <i class="fas fa-times remove-tag" data-id="${symptomId}"></i>
            </span>
        `;
    }).join('');

    // Add event listeners to remove buttons
    const removeBtns = selectedTags.querySelectorAll('.remove-tag');
    removeBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const id = e.target.dataset.id;
            const checkbox = document.getElementById(id);
            if (checkbox) checkbox.checked = false;
            selectedSymptoms = selectedSymptoms.filter(s => s !== id);
            updateSelectedTags();
        });
    });
}

// ============================================
// CLEAR ALL SYMPTOMS
// ============================================
clearBtn.addEventListener('click', () => {
    selectedSymptoms = [];
    const checkboxes = symptomsGrid.querySelectorAll('input[type="checkbox"]');
    checkboxes.forEach(cb => cb.checked = false);
    updateSelectedTags();
});

// ============================================
// PREDICTION LOGIC
// ============================================
function predictDisease() {
    if (selectedSymptoms.length === 0) {
        alert('Please select at least one symptom to get a prediction.');
        return;
    }

    // Show loading, hide form
    symptomForm.style.display = 'none';
    loadingContainer.classList.add('active');
    resultsContainer.classList.remove('active');

    // Animate progress bar
    let progress = 0;
    const progressInterval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress > 95) progress = 95;
        progressBar.style.width = `${progress}%`;
    }, 200);

    // Simulate AI processing delay
    setTimeout(() => {
        clearInterval(progressInterval);
        progressBar.style.width = '100%';

        setTimeout(() => {
            loadingContainer.classList.remove('active');
            displayResults(calculatePrediction());
        }, 300);
    }, 2000);
}

function calculatePrediction() {
    let bestMatch = null;
    let highestScore = 0;

    // Calculate match scores for each disease
    for (const [key, disease] of Object.entries(diseases)) {
        const matchingSymptoms = disease.symptoms.filter(s => selectedSymptoms.includes(s));
        const matchCount = matchingSymptoms.length;
        
        // Calculate score based on matching symptoms and minimum required
        if (matchCount >= disease.minMatch) {
            const score = (matchCount / disease.symptoms.length) * 100;
            
            if (score > highestScore) {
                highestScore = score;
                bestMatch = {
                    ...disease,
                    matchedSymptoms: matchingSymptoms,
                    confidence: Math.min(Math.round(score), 95)
                };
            }
        }
    }

    // Default result if no match found
    if (!bestMatch) {
        return {
            name: 'General Health Concern',
            icon: 'fa-question-circle',
            confidence: 0,
            matchedSymptoms: selectedSymptoms,
            causes: [
                'Symptoms may be related to various conditions',
                'Could be due to stress or fatigue',
                'May indicate a need for general health assessment',
                'Environmental factors might be contributing'
            ],
            precautions: [
                'Get adequate rest and sleep',
                'Stay hydrated',
                'Maintain a balanced diet',
                'Monitor symptoms for any changes',
                'Reduce stress levels'
            ],
            actions: [
                'Track your symptoms over the next few days',
                'Schedule a general health checkup',
                'Consult a healthcare provider for proper evaluation',
                'Consider keeping a health diary',
                'Seek medical attention if symptoms worsen'
            ]
        };
    }

    return bestMatch;
}

// ============================================
// DISPLAY RESULTS
// ============================================
function displayResults(prediction) {
    resultsContainer.classList.add('active');

    // Update disease info
    document.getElementById('diseaseIcon').innerHTML = `<i class="fas ${prediction.icon}"></i>`;
    document.getElementById('diseaseName').textContent = prediction.name;
    document.getElementById('confidence').textContent = `Confidence: ${prediction.confidence}%`;

    // Update confidence color
    const confidenceEl = document.getElementById('confidence');
    if (prediction.confidence >= 70) {
        confidenceEl.style.background = 'var(--success)';
    } else if (prediction.confidence >= 40) {
        confidenceEl.style.background = 'var(--warning)';
    } else {
        confidenceEl.style.background = 'var(--danger)';
    }

    // Update lists
    document.getElementById('causesList').innerHTML = prediction.causes.map(c => `<li>${c}</li>`).join('');
    document.getElementById('precautionsList').innerHTML = prediction.precautions.map(p => `<li>${p}</li>`).join('');
    document.getElementById('actionsList').innerHTML = prediction.actions.map(a => `<li>${a}</li>`).join('');
}

// ============================================
// NEW PREDICTION BUTTON
// ============================================
newPredictionBtn.addEventListener('click', () => {
    resultsContainer.classList.remove('active');
    symptomForm.style.display = 'block';
    progressBar.style.width = '0%';
});

// ============================================
// PRINT RESULTS
// ============================================
printResultBtn.addEventListener('click', () => {
    window.print();
});

// ============================================
// PREDICT BUTTON
// ============================================
predictBtn.addEventListener('click', predictDisease);

// ============================================
// NAVIGATION HANDLING
// ============================================
navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
    });
});

// ============================================
// CHATBOT FUNCTIONALITY
// ============================================
chatbotToggle.addEventListener('click', () => {
    chatbotContainer.classList.toggle('active');
});

chatbotClose.addEventListener('click', () => {
    chatbotContainer.classList.remove('active');
});

// Chatbot responses database
const chatbotResponses = {
    greetings: ['hello', 'hi', 'hey', 'good morning', 'good afternoon'],
    symptoms: ['symptom', 'symptoms', 'feeling', 'pain', 'sick'],
    help: ['help', 'how', 'what', 'guide'],
    thanks: ['thank', 'thanks', 'appreciate'],
    default: "I'm here to help you with health-related questions. You can ask about symptoms, how to use the prediction system, or general health advice. For accurate diagnosis, please use our symptom checker or consult a healthcare provider."
};

function getChatbotResponse(message) {
    const lowerMessage = message.toLowerCase();

    if (chatbotResponses.greetings.some(g => lowerMessage.includes(g))) {
        return "Hello! Welcome to HealthPredict AI. How can I assist you today? You can ask me about symptoms, how to use the prediction system, or general health questions.";
    }

    if (chatbotResponses.symptoms.some(s => lowerMessage.includes(s))) {
        return "To check your symptoms, please use our AI Prediction tool. Click on 'Predict' in the navigation menu, select the symptoms you're experiencing, and click 'Predict Disease' to get a preliminary assessment.";
    }

    if (chatbotResponses.help.some(h => lowerMessage.includes(h))) {
        return "Here's how to use HealthPredict AI:\n\n1. Go to the 'Predict' section\n2. Select all symptoms you're experiencing\n3. Click 'Predict Disease'\n4. Review your results and recommendations\n\nRemember, always consult a healthcare professional for accurate diagnosis!";
    }

    if (chatbotResponses.thanks.some(t => lowerMessage.includes(t))) {
        return "You're welcome! Stay healthy and don't hesitate to reach out if you have more questions. Remember, your health is our priority! 💙";
    }

    if (lowerMessage.includes('doctor') || lowerMessage.includes('hospital')) {
        return "If you're experiencing severe symptoms, please contact your local healthcare provider or emergency services immediately. Our prediction system provides preliminary assessments only and cannot replace professional medical advice.";
    }

    if (lowerMessage.includes('accurate') || lowerMessage.includes('accuracy')) {
        return "Our AI system is designed to provide preliminary assessments based on symptom patterns. While we strive for accuracy, it's important to understand that this is not a replacement for professional medical diagnosis. Always consult a healthcare provider for accurate diagnosis and treatment.";
    }

    return chatbotResponses.default;
}

function sendChatMessage() {
    const message = chatInput.value.trim();
    if (!message) return;

    // Add user message
    addChatMessage(message, 'user');
    chatInput.value = '';

    // Simulate typing delay
    setTimeout(() => {
        const response = getChatbotResponse(message);
        addChatMessage(response, 'bot');
    }, 500 + Math.random() * 500);
}

function addChatMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${text.replace(/\n/g, '<br>')}</p>
        </div>
    `;
    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

chatSendBtn.addEventListener('click', sendChatMessage);
chatInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendChatMessage();
});

// ============================================
// LOGIN MODAL
// ============================================
loginBtn.addEventListener('click', (e) => {
    e.preventDefault();
    loginModal.classList.add('active');
});

modalClose.addEventListener('click', () => {
    loginModal.classList.remove('active');
});

loginModal.addEventListener('click', (e) => {
    if (e.target === loginModal) {
        loginModal.classList.remove('active');
    }
});

// Tab switching
tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        
        // Update active tab button
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Update active tab content
        document.querySelectorAll('.tab-content').forEach(content => {
            content.classList.remove('active');
        });
        document.getElementById(`${tab}Tab`).classList.add('active');
    });
});

// Prevent form submission (frontend only demo)
document.querySelectorAll('.auth-form').forEach(form => {
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('login succesful');
        loginModal.classList.remove('active');
    });
});

// ============================================
// SMOOTH SCROLLING FOR NAVIGATION
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============================================
// SCROLL EFFECTS
// ============================================
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = 'var(--shadow-md)';
    } else {
        navbar.style.boxShadow = 'var(--shadow-sm)';
    }
});

// ============================================
// INITIALIZE APPLICATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    initializeSymptomsGrid();
    updateSelectedTags();
});
