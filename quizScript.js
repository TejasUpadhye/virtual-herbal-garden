// Comprehensive Question Bank
const questionBank = {
    easy: [
        {
            question: "Which plant is known as the 'Queen of Herbs' in Ayurveda?",
            options: ["Tulsi", "Ashwagandha", "Turmeric", "Neem"],
            answer: 0,
            category: "Plant Identification",
            explanation: "Tulsi (Holy Basil) is called the 'Queen of Herbs' due to its sacred status and numerous health benefits in Ayurvedic medicine."
        },
        {
            question: "What is the active compound in Turmeric that provides anti-inflammatory benefits?",
            options: ["Curcumin", "Gingerol", "Allicin", "Quercetin"],
            answer: 0,
            category: "Medicinal Properties",
            explanation: "Curcumin is the main active ingredient in turmeric, responsible for its powerful anti-inflammatory and antioxidant properties."
        },
        {
            question: "Which plant is commonly used for stress relief and better sleep?",
            options: ["Chamomile", "Peppermint", "Ashwagandha", "Basil"],
            answer: 2,
            category: "Therapeutic Uses",
            explanation: "Ashwagandha is an adaptogenic herb known for reducing stress, anxiety, and promoting better sleep quality."
        },
        {
            question: "Clove oil is primarily used for which health concern?",
            options: ["Skin issues", "Toothache", "Headache", "Digestion"],
            answer: 1,
            category: "Therapeutic Uses",
            explanation: "Clove oil contains eugenol, a natural anesthetic that effectively relieves toothache and dental pain."
        },
        {
            question: "Which herb is known as 'Indian Winter Cherry'?",
            options: ["Ashwagandha", "Brahmi", "Shatavari", "Guduchi"],
            answer: 0,
            category: "Plant Identification"
        },
        {
            question: "Cardamom is primarily used to aid which bodily function?",
            options: ["Digestion", "Circulation", "Respiration", "Vision"],
            answer: 0,
            category: "Therapeutic Uses"
        },
        {
            question: "Which plant is traditionally planted in Hindu courtyards?",
            options: ["Neem", "Tulsi", "Mango", "Banana"],
            answer: 1,
            category: "Cultural Significance"
        },
        {
            question: "Cinnamon is known to help regulate which health parameter?",
            options: ["Blood pressure", "Blood sugar", "Cholesterol", "All of the above"],
            answer: 3,
            category: "Medicinal Properties"
        },
        {
            question: "Which spice is known as the 'Queen of Spices'?",
            options: ["Saffron", "Cardamom", "Vanilla", "Cinnamon"],
            answer: 1,
            category: "Plant Identification"
        },
        {
            question: "Turmeric is related to which plant family?",
            options: ["Mint", "Ginger", "Basil", "Pepper"],
            answer: 1,
            category: "Plant Biology"
        },
        {
            question: "Which herb is known for boosting immunity?",
            options: ["Tulsi", "Parsley", "Cilantro", "Dill"],
            answer: 0,
            category: "Therapeutic Uses"
        },
        {
            question: "Ashwagandha belongs to which category of herbs?",
            options: ["Stimulants", "Adaptogens", "Sedatives", "Diuretics"],
            answer: 1,
            category: "Medicinal Properties"
        },
        {
            question: "Which part of the clove plant is used as a spice?",
            options: ["Root", "Leaf", "Flower bud", "Seed"],
            answer: 2,
            category: "Plant Biology"
        },
        {
            question: "Tulsi leaves are commonly consumed in which form?",
            options: ["Raw/Fresh", "Tea/Decoction", "Powder", "All of the above"],
            answer: 3,
            category: "Usage Methods"
        },
        {
            question: "Which herb is known for its antibacterial properties?",
            options: ["Clove", "Lettuce", "Cucumber", "Spinach"],
            answer: 0,
            category: "Medicinal Properties"
        }
    ],
    medium: [
        {
            question: "What is the scientific name of Tulsi?",
            options: ["Ocimum sanctum", "Withania somnifera", "Curcuma longa", "Zingiber officinale"],
            answer: 0,
            category: "Scientific Knowledge"
        },
        {
            question: "Which compound in Ashwagandha is responsible for its adaptogenic properties?",
            options: ["Withanolides", "Flavonoids", "Tannins", "Alkaloids"],
            answer: 0,
            category: "Medicinal Properties"
        },
        {
            question: "How long has turmeric been used in Ayurvedic medicine?",
            options: ["500 years", "1000 years", "2000 years", "4000+ years"],
            answer: 3,
            category: "Historical Knowledge"
        },
        {
            question: "Which herb should be avoided during pregnancy?",
            options: ["Ginger", "Ashwagandha", "Peppermint", "Chamomile"],
            answer: 1,
            category: "Safety & Contraindications"
        },
        {
            question: "Eugenol, the active compound in clove, has what percentage concentration?",
            options: ["15-25%", "35-45%", "70-90%", "95-99%"],
            answer: 2,
            category: "Medicinal Properties"
        },
        {
            question: "What is the recommended daily dosage of turmeric for adults?",
            options: ["100-200mg", "500-1000mg", "1500-2000mg", "3000-4000mg"],
            answer: 1,
            category: "Dosage & Usage"
        },
        {
            question: "Which bioactive compound enhances curcumin absorption?",
            options: ["Ginger", "Black pepper (Piperine)", "Honey", "Garlic"],
            answer: 1,
            category: "Scientific Knowledge"
        },
        {
            question: "Cardamom is native to which region?",
            options: ["China", "Western Ghats of India", "Mediterranean", "South America"],
            answer: 1,
            category: "Geographical Origin"
        },
        {
            question: "Which herb is contraindicated with blood thinners like Warfarin?",
            options: ["Basil", "Turmeric", "Parsley", "Coriander"],
            answer: 1,
            category: "Safety & Contraindications"
        },
        {
            question: "What is the optimal time to consume Ashwagandha?",
            options: ["Morning with breakfast", "Afternoon", "Evening before bed", "Anytime"],
            answer: 2,
            category: "Dosage & Usage"
        },
        {
            question: "Which enzyme in turmeric aids liver detoxification?",
            options: ["Amylase", "Glutathione S-transferase", "Lipase", "Protease"],
            answer: 1,
            category: "Scientific Knowledge"
        },
        {
            question: "Tulsi essential oil is primarily extracted from which part?",
            options: ["Roots", "Flowers", "Leaves", "Seeds"],
            answer: 2,
            category: "Plant Biology"
        },
        {
            question: "Which civilization first documented the use of cinnamon?",
            options: ["Roman", "Egyptian", "Greek", "Chinese"],
            answer: 1,
            category: "Historical Knowledge"
        },
        {
            question: "Cardamom helps in the treatment of which respiratory condition?",
            options: ["Asthma", "Bronchitis", "Both A and B", "Neither"],
            answer: 2,
            category: "Therapeutic Uses"
        },
        {
            question: "What is the shelf life of properly stored dried Tulsi leaves?",
            options: ["3 months", "6 months", "1 year", "2 years"],
            answer: 2,
            category: "Storage & Preservation"
        },
        {
            question: "Which antioxidant property does clove exhibit?",
            options: ["Low", "Moderate", "High", "Highest among all spices"],
            answer: 3,
            category: "Medicinal Properties"
        },
        {
            question: "Ashwagandha may interact with which class of medications?",
            options: ["Antibiotics", "Thyroid medications", "Pain relievers", "Vitamins"],
            answer: 1,
            category: "Safety & Contraindications"
        },
        {
            question: "What is the pH level preferred by turmeric plants?",
            options: ["4.5-5.5", "6.0-7.5", "7.5-8.5", "8.5-9.5"],
            answer: 1,
            category: "Plant Biology"
        },
        {
            question: "Which form of turmeric has the highest bioavailability?",
            options: ["Raw powder", "Cooked in oil", "Liposomal form", "Dried root"],
            answer: 2,
            category: "Scientific Knowledge"
        },
        {
            question: "Cinnamon bark is harvested during which season?",
            options: ["Spring", "Summer", "Monsoon", "Winter"],
            answer: 2,
            category: "Plant Biology"
        },
        {
            question: "Which Ayurvedic dosha does Tulsi primarily balance?",
            options: ["Vata", "Pitta", "Kapha", "All three"],
            answer: 2,
            category: "Ayurvedic Principles"
        },
        {
            question: "What is the active ingredient in cardamom that aids digestion?",
            options: ["Cineole", "Menthol", "Capsaicin", "Thymol"],
            answer: 0,
            category: "Medicinal Properties"
        },
        {
            question: "Clove is effective against which type of bacteria?",
            options: ["Gram-positive only", "Gram-negative only", "Both", "Neither"],
            answer: 2,
            category: "Medicinal Properties"
        },
        {
            question: "Which vitamin is abundant in fresh Tulsi leaves?",
            options: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin E"],
            answer: 1,
            category: "Nutritional Value"
        },
        {
            question: "Ashwagandha's traditional use includes treatment for:",
            options: ["Insomnia", "Low energy", "Poor memory", "All of the above"],
            answer: 3,
            category: "Therapeutic Uses"
        }
    ],
    hard: [
        {
            question: "What is the LD50 (lethal dose) of curcumin in animal studies?",
            options: ["<500 mg/kg", "500-1000 mg/kg", "2000-5000 mg/kg", ">5000 mg/kg"],
            answer: 3,
            category: "Toxicology & Safety",
            explanation: "Curcumin has a very high LD50 (>5000 mg/kg), indicating its exceptional safety profile even at high doses."
        },
        {
            question: "Which cytochrome P450 enzyme does Ashwagandha potentially inhibit?",
            options: ["CYP1A2", "CYP2D6", "CYP3A4", "CYP2C9"],
            answer: 2,
            category: "Drug Interactions"
        },
        {
            question: "What is the mechanism of action of eugenol in clove for pain relief?",
            options: ["COX-2 inhibition", "Sodium channel blockade", "GABA agonism", "Opioid receptor activation"],
            answer: 1,
            category: "Pharmacology"
        },
        {
            question: "Which molecular pathway does curcumin primarily affect for anti-inflammatory action?",
            options: ["PI3K/Akt", "NF-κB", "MAPK", "JAK-STAT"],
            answer: 1,
            category: "Molecular Mechanisms"
        },
        {
            question: "What is the bioavailability percentage of standard curcumin?",
            options: ["<1%", "5-10%", "20-30%", "40-50%"],
            answer: 0,
            category: "Pharmacokinetics"
        },
        {
            question: "Which withanolide in Ashwagandha has the highest concentration?",
            options: ["Withaferin A", "Withanolide A", "Withanone", "12-Deoxywithastramonolide"],
            answer: 0,
            category: "Phytochemistry"
        },
        {
            question: "Cardamom's 1,8-cineole content affects which neurotransmitter system?",
            options: ["Dopaminergic", "Serotonergic", "Cholinergic", "GABAergic"],
            answer: 2,
            category: "Neuropharmacology"
        },
        {
            question: "What percentage of curcuminoids should standardized turmeric extract contain?",
            options: ["10-20%", "40-50%", "75-85%", "95-100%"],
            answer: 2,
            category: "Quality Standards"
        },
        {
            question: "Which receptor does Tulsi's eugenol component interact with?",
            options: ["TRPV1", "CB1", "5-HT1A", "D2"],
            answer: 0,
            category: "Receptor Pharmacology"
        },
        {
            question: "What is the elimination half-life of curcumin in humans?",
            options: ["30 minutes", "2-3 hours", "6-7 hours", "12-24 hours"],
            answer: 2,
            category: "Pharmacokinetics"
        },
        {
            question: "Which phase II metabolic enzyme does curcumin induce?",
            options: ["UDP-glucuronosyltransferase", "Sulfotransferase", "Glutathione S-transferase", "All of the above"],
            answer: 3,
            category: "Metabolism"
        },
        {
            question: "Ashwagandha's GABA-mimetic activity occurs through which mechanism?",
            options: ["Direct GABA-A binding", "GABA reuptake inhibition", "GABA-B modulation", "Indirect GABAergic modulation"],
            answer: 3,
            category: "Neuropharmacology"
        },
        {
            question: "What is the required temperature for optimal curcumin extraction?",
            options: ["25-35°C", "45-55°C", "65-75°C", "85-95°C"],
            answer: 2,
            category: "Extraction Methods"
        },
        {
            question: "Which isomer of cinnamaldehyde is most abundant in cinnamon?",
            options: ["E-isomer (trans)", "Z-isomer (cis)", "Both equally", "Neither"],
            answer: 0,
            category: "Chemical Structure"
        },
        {
            question: "What is the primary route of curcumin metabolism?",
            options: ["Hepatic glucuronidation", "Renal excretion", "Biliary excretion", "Pulmonary metabolism"],
            answer: 0,
            category: "Metabolism"
        },
        {
            question: "Which analytical method is gold standard for withanolide quantification?",
            options: ["UV-Vis spectroscopy", "HPLC-DAD", "LC-MS/MS", "GC-FID"],
            answer: 2,
            category: "Analytical Methods"
        },
        {
            question: "What is the partition coefficient (log P) of curcumin?",
            options: ["0.5-1.0", "1.5-2.0", "2.5-3.5", "4.0-5.0"],
            answer: 2,
            category: "Physicochemical Properties"
        },
        {
            question: "Which free radical does turmeric's curcumin most effectively scavenge?",
            options: ["Superoxide anion", "Hydroxyl radical", "Peroxyl radical", "All equally"],
            answer: 1,
            category: "Antioxidant Mechanisms"
        },
        {
            question: "Ashwagandha's cortisol-reducing effect occurs through which pathway?",
            options: ["Direct HPA axis inhibition", "11β-HSD1 inhibition", "CRH receptor antagonism", "ACTH suppression"],
            answer: 0,
            category: "Endocrine Pharmacology"
        },
        {
            question: "What is the optimal particle size for enhanced curcumin bioavailability?",
            options: ["<100 nm", "100-500 nm", "500-1000 nm", ">1000 nm"],
            answer: 0,
            category: "Nanotechnology"
        },
        {
            question: "Which enzyme in cardamom contributes to its antimutagenic properties?",
            options: ["Peroxidase", "Catalase", "Superoxide dismutase", "Glutathione peroxidase"],
            answer: 3,
            category: "Enzyme Activity"
        },
        {
            question: "What is the therapeutic index of Withania somnifera extracts?",
            options: ["5-10", "20-40", "100-200", ">1000"],
            answer: 3,
            category: "Safety Parameters"
        },
        {
            question: "Which chromatographic technique best separates curcuminoids?",
            options: ["Normal phase HPLC", "Reverse phase HPLC", "Ion exchange", "Size exclusion"],
            answer: 1,
            category: "Analytical Methods"
        },
        {
            question: "What is the pKa value of curcumin's phenolic groups?",
            options: ["7.5-8.0", "8.5-9.0", "9.5-10.0", "10.5-11.0"],
            answer: 2,
            category: "Chemical Properties"
        },
        {
            question: "Tulsi's radioprotective effects are mediated through which pathway?",
            options: ["NRF2 activation", "p53 upregulation", "DNA repair enhancement", "All of the above"],
            answer: 3,
            category: "Molecular Mechanisms"
        },
        {
            question: "What is the optimal extraction solvent polarity index for curcuminoids?",
            options: ["2-3", "4-5", "6-7", "8-9"],
            answer: 2,
            category: "Extraction Chemistry"
        },
        {
            question: "Which microRNA does Ashwagandha regulate in neuroprotection?",
            options: ["miR-21", "miR-134", "miR-155", "miR-210"],
            answer: 1,
            category: "Epigenetics"
        },
        {
            question: "What is the Km value of cyclooxygenase for curcumin?",
            options: ["0.1-0.5 μM", "1-5 μM", "10-20 μM", "50-100 μM"],
            answer: 1,
            category: "Enzyme Kinetics"
        },
        {
            question: "Which terpene in cardamom exhibits the highest antimicrobial activity?",
            options: ["α-Pinene", "β-Pinene", "Limonene", "α-Terpineol"],
            answer: 3,
            category: "Antimicrobial Properties"
        },
        {
            question: "What is the Henry's law constant for eugenol?",
            options: ["1.2×10⁻⁴", "3.5×10⁻⁵", "7.8×10⁻⁶", "9.2×10⁻⁷"],
            answer: 1,
            category: "Physical Chemistry"
        },
        {
            question: "Which transcription factor does curcumin primarily modulate for cancer prevention?",
            options: ["AP-1", "STAT3", "NF-κB", "All of the above"],
            answer: 3,
            category: "Cancer Biology"
        },
        {
            question: "What is the critical micelle concentration of curcumin in aqueous solution?",
            options: ["0.1 μM", "1.0 μM", "10 μM", "100 μM"],
            answer: 1,
            category: "Solution Chemistry"
        },
        {
            question: "Ashwagandha's anxiolytic effect is comparable to which pharmaceutical?",
            options: ["Diazepam", "Lorazepam", "Both A and B", "Neither"],
            answer: 2,
            category: "Comparative Pharmacology"
        },
        {
            question: "What is the dissociation constant (Kd) of curcumin for HSA binding?",
            options: ["0.5 μM", "2.0 μM", "5.0 μM", "10.0 μM"],
            answer: 1,
            category: "Protein Binding"
        },
        {
            question: "Which epigenetic modification does Tulsi's ursolic acid induce?",
            options: ["DNA methylation", "Histone acetylation", "Histone methylation", "All of the above"],
            answer: 3,
            category: "Epigenetic Mechanisms"
        },
        {
            question: "What is the optimal pH for curcumin stability in solution?",
            options: ["pH 2-3", "pH 4-5", "pH 6-7", "pH 8-9"],
            answer: 2,
            category: "Stability Studies"
        },
        {
            question: "Which kinase does cinnamaldehyde inhibit for insulin sensitization?",
            options: ["IKK-β", "JNK", "ERK", "PKC"],
            answer: 1,
            category: "Metabolic Pathways"
        },
        {
            question: "What is the blood-brain barrier penetration coefficient of curcumin?",
            options: ["Low (<10⁻⁶)", "Moderate (10⁻⁶-10⁻⁵)", "High (10⁻⁵-10⁻⁴)", "Very high (>10⁻⁴)"],
            answer: 0,
            category: "CNS Pharmacokinetics"
        },
        {
            question: "Which Ayurvedic rasayana property does Ashwagandha primarily exhibit?",
            options: ["Medhya (nootropic)", "Balya (strength)", "Vajikara (aphrodisiac)", "All three"],
            answer: 3,
            category: "Ayurvedic Classification"
        },
        {
            question: "What is the quantum yield of curcumin fluorescence?",
            options: ["0.001-0.01", "0.01-0.1", "0.1-0.5", "0.5-1.0"],
            answer: 1,
            category: "Optical Properties"
        }
    ]
};

// Quiz State Management
let currentDifficulty = 'medium';
let currentQuestions = [];
let currentQuestionIndex = 0;
let userAnswers = [];
let timeLimit = 900; // seconds
let timeRemaining = 900;
let timerInterval = null;
let quizStartTime = null;
let isPaused = false;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM Loaded - Initializing quiz...');
    setupStartScreen();
    setupEventListeners();
    console.log('Quiz initialized successfully');
});

function setupStartScreen() {
    const difficultyCards = document.querySelectorAll('.difficulty-card');
    console.log('Found difficulty cards:', difficultyCards.length);
    difficultyCards.forEach(card => {
        card.addEventListener('click', () => {
            console.log('Difficulty card clicked:', card.dataset.level);
            difficultyCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            currentDifficulty = card.dataset.level;
        });
    });
}

function setupEventListeners() {
    const startBtn = document.getElementById('startQuizBtn');
    console.log('Start button found:', startBtn);
    if (startBtn) {
        startBtn.addEventListener('click', () => {
            console.log('Start Quiz button clicked!');
            startQuiz();
        });
    }
    
    const prevBtn = document.getElementById('prevBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => navigateQuestion(-1));
    
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) nextBtn.addEventListener('click', () => navigateQuestion(1));
    
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) submitBtn.addEventListener('click', showSubmitConfirmation);
    
    const pauseBtn = document.getElementById('pauseBtn');
    if (pauseBtn) pauseBtn.addEventListener('click', pauseQuiz);
    
    const resumeBtn = document.getElementById('resumeBtn');
    if (resumeBtn) resumeBtn.addEventListener('click', resumeQuiz);
    
    const quitBtn = document.getElementById('quitBtn');
    if (quitBtn) quitBtn.addEventListener('click', quitQuiz);
    
    const confirmSubmitBtn = document.getElementById('confirmSubmitBtn');
    if (confirmSubmitBtn) confirmSubmitBtn.addEventListener('click', submitQuiz);
    
    const cancelSubmitBtn = document.getElementById('cancelSubmitBtn');
    if (cancelSubmitBtn) cancelSubmitBtn.addEventListener('click', () => hideModal('submitModal'));
    
    const retakeBtn = document.getElementById('retakeBtn');
    if (retakeBtn) retakeBtn.addEventListener('click', () => location.reload());
    
    const homeBtn = document.getElementById('homeBtn');
    if (homeBtn) homeBtn.addEventListener('click', () => window.location.href = 'home.html');
    
    const reviewBtn = document.getElementById('reviewBtn');
    if (reviewBtn) reviewBtn.addEventListener('click', showReviewScreen);
}

function startQuiz() {
    // Set quiz parameters based on difficulty
    const params = {
        easy: { questions: 15, time: 600 },
        medium: { questions: 25, time: 900 },
        hard: { questions: 40, time: 1200 }
    };
    
    const config = params[currentDifficulty];
    currentQuestions = getRandomQuestions(questionBank[currentDifficulty], config.questions);
    timeLimit = config.time;
    timeRemaining = config.time;
    userAnswers = Array(currentQuestions.length).fill(null);
    currentQuestionIndex = 0;
    
    // Update UI
    document.getElementById('totalQuestions').textContent = currentQuestions.length;
    document.querySelector('.total-questions').textContent = currentQuestions.length;
    
    // Switch screens
    switchScreen('startScreen', 'quizScreen');
    
    // Start quiz
    quizStartTime = Date.now();
    startTimer();
    renderQuestion();
    renderQuestionGrid();
}

function getRandomQuestions(pool, count) {
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    return shuffled.slice(0, Math.min(count, pool.length));
}

function switchScreen(from, to) {
    document.getElementById(from).classList.remove('active');
    document.getElementById(to).classList.add('active');
}

function startTimer() {
    updateTimerDisplay();
    timerInterval = setInterval(() => {
        if (!isPaused) {
            timeRemaining--;
            updateTimerDisplay();
            
            if (timeRemaining <= 60) {
                document.getElementById('timer').classList.add('warning');
            }
            
            if (timeRemaining <= 0) {
                clearInterval(timerInterval);
                submitQuiz();
            }
        }
    }, 1000);
}

function updateTimerDisplay() {
    const minutes = Math.floor(timeRemaining / 60);
    const seconds = timeRemaining % 60;
    document.getElementById('timerText').textContent = 
        `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

function renderQuestion() {
    const question = currentQuestions[currentQuestionIndex];
    
    // Update progress
    document.getElementById('questionNum').textContent = currentQuestionIndex + 1;
    document.getElementById('progressFill').style.width = 
        `${((currentQuestionIndex + 1) / currentQuestions.length) * 100}%`;
    
    // Update question card
    document.getElementById('questionCategory').textContent = question.category || 'General Knowledge';
    document.getElementById('questionType').textContent = 'Multiple Choice';
    document.getElementById('questionText').textContent = question.question;
    
    // Render options
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        if (userAnswers[currentQuestionIndex] === index) {
            optionDiv.classList.add('selected');
        }
        
        optionDiv.innerHTML = `
            <div class="option-radio"></div>
            <span class="option-text">${option}</span>
        `;
        
        optionDiv.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(optionDiv);
    });
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = currentQuestionIndex === 0;
    
    updateQuestionGrid();
}

function selectOption(optionIndex) {
    userAnswers[currentQuestionIndex] = optionIndex;
    renderQuestion();
    updateQuestionGrid();
}

function navigateQuestion(direction) {
    const newIndex = currentQuestionIndex + direction;
    if (newIndex >= 0 && newIndex < currentQuestions.length) {
        currentQuestionIndex = newIndex;
        renderQuestion();
    }
}

function renderQuestionGrid() {
    const grid = document.getElementById('questionGrid');
    grid.innerHTML = '';
    
    currentQuestions.forEach((_, index) => {
        const gridItem = document.createElement('div');
        gridItem.className = 'grid-item';
        gridItem.textContent = index + 1;
        
        if (userAnswers[index] !== null) {
            gridItem.classList.add('answered');
        }
        if (index === currentQuestionIndex) {
            gridItem.classList.add('current');
        }
        
        gridItem.addEventListener('click', () => {
            currentQuestionIndex = index;
            renderQuestion();
        });
        
        grid.appendChild(gridItem);
    });
}

function updateQuestionGrid() {
    renderQuestionGrid();
}

function pauseQuiz() {
    isPaused = true;
    showModal('pauseModal');
}

function resumeQuiz() {
    isPaused = false;
    hideModal('pauseModal');
}

function quitQuiz() {
    if (confirm('Are you sure you want to quit? Your progress will be lost.')) {
        window.location.href = 'home.html';
    }
}

function showSubmitConfirmation() {
    const answeredCount = userAnswers.filter(a => a !== null).length;
    document.getElementById('answeredCount').textContent = answeredCount;
    document.getElementById('totalCount').textContent = currentQuestions.length;
    
    const warningText = document.getElementById('warningText');
    if (answeredCount < currentQuestions.length) {
        warningText.style.display = 'block';
    } else {
        warningText.style.display = 'none';
    }
    
    showModal('submitModal');
}

function submitQuiz() {
    clearInterval(timerInterval);
    hideModal('submitModal');
    
    // Calculate results
    const results = calculateResults();
    displayResults(results);
    
    switchScreen('quizScreen', 'resultsScreen');
}

function calculateResults() {
    let correct = 0;
    let wrong = 0;
    const categoryScores = {};
    
    currentQuestions.forEach((question, index) => {
        const category = question.category || 'General';
        if (!categoryScores[category]) {
            categoryScores[category] = { correct: 0, total: 0 };
        }
        categoryScores[category].total++;
        
        if (userAnswers[index] === question.answer) {
            correct++;
            categoryScores[category].correct++;
        } else if (userAnswers[index] !== null) {
            wrong++;
        }
    });
    
    const timeTaken = timeLimit - timeRemaining;
    const percentage = (correct / currentQuestions.length) * 100;
    
    return {
        correct,
        wrong,
        unanswered: currentQuestions.length - correct - wrong,
        total: currentQuestions.length,
        percentage,
        timeTaken,
        categoryScores
    };
}

function displayResults(results) {
    // Update scores
    document.getElementById('finalScore').textContent = `${results.correct}/${results.total}`;
    document.getElementById('scorePercentage').textContent = `${results.percentage.toFixed(1)}%`;
    document.getElementById('correctAnswers').textContent = results.correct;
    document.getElementById('wrongAnswers').textContent = results.wrong;
    document.getElementById('accuracy').textContent = `${results.percentage.toFixed(1)}%`;
    
    // Format time taken
    const minutes = Math.floor(results.timeTaken / 60);
    const seconds = results.timeTaken % 60;
    document.getElementById('timeTaken').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
    
    // Update result title based on performance
    const resultTitle = document.getElementById('resultTitle');
    const resultIcon = document.getElementById('resultIcon');
    
    if (results.percentage >= 90) {
        resultTitle.textContent = 'Outstanding! 🏆';
        resultIcon.innerHTML = '<i class="fas fa-trophy"></i>';
    } else if (results.percentage >= 75) {
        resultTitle.textContent = 'Excellent Work!';
        resultIcon.innerHTML = '<i class="fas fa-star"></i>';
    } else if (results.percentage >= 60) {
        resultTitle.textContent = 'Good Job!';
        resultIcon.innerHTML = '<i class="fas fa-thumbs-up"></i>';
    } else {
        resultTitle.textContent = 'Keep Learning!';
        resultIcon.innerHTML = '<i class="fas fa-book"></i>';
    }
    
    // Display category breakdown
    displayCategoryBreakdown(results.categoryScores);
    
    // Display achievements
    displayAchievements(results);
}

function displayCategoryBreakdown(categoryScores) {
    const container = document.getElementById('categoryBreakdown');
    container.innerHTML = '';
    
    Object.entries(categoryScores).forEach(([category, scores]) => {
        const percentage = (scores.correct / scores.total) * 100;
        
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'category-item';
        categoryDiv.innerHTML = `
            <div class="category-header">
                <span class="category-name">${category}</span>
                <span class="category-score">${scores.correct}/${scores.total}</span>
            </div>
            <div class="category-bar">
                <div class="category-fill" style="width: ${percentage}%"></div>
            </div>
        `;
        
        container.appendChild(categoryDiv);
    });
}

function displayAchievements(results) {
    const achievements = [];
    
    if (results.percentage === 100) {
        achievements.push({
            icon: '🏆',
            title: 'Perfect Score',
            description: 'Answered all questions correctly!'
        });
    }
    
    if (results.percentage >= 90) {
        achievements.push({
            icon: '⭐',
            title: 'Excellence',
            description: 'Scored above 90%'
        });
    }
    
    if (results.timeTaken < timeLimit * 0.5) {
        achievements.push({
            icon: '⚡',
            title: 'Speed Demon',
            description: 'Completed in record time!'
        });
    }
    
    if (currentDifficulty === 'hard' && results.percentage >= 75) {
        achievements.push({
            icon: '🎓',
            title: 'Expert',
            description: 'Mastered hard difficulty!'
        });
    }
    
    const container = document.getElementById('achievementGrid');
    container.innerHTML = '';
    
    if (achievements.length > 0) {
        achievements.forEach(achievement => {
            const card = document.createElement('div');
            card.className = 'achievement-card unlocked';
            card.innerHTML = `
                <div class="achievement-icon">${achievement.icon}</div>
                <h4 class="achievement-title">${achievement.title}</h4>
                <p class="achievement-desc">${achievement.description}</p>
            `;
            container.appendChild(card);
        });
    } else {
        document.getElementById('achievements').style.display = 'none';
    }
}

function showModal(modalId) {
    document.getElementById(modalId).classList.add('active');
}

function hideModal(modalId) {
    document.getElementById(modalId).classList.remove('active');
}

function showReviewScreen() {
    // Hide results screen and show quiz screen in review mode
    document.getElementById('resultsScreen').classList.remove('active');
    document.getElementById('quizScreen').classList.add('active');
    
    // Disable all interactions and show answers
    currentQuestion = 0;
    displayReviewQuestion();
    
    // Update header to show "Review Mode"
    document.getElementById('questionNum').textContent = 'Review';
    document.getElementById('timerText').textContent = 'Complete';
    
    // Hide submit button and update navigation buttons
    const submitBtn = document.getElementById('submitBtn');
    if (submitBtn) submitBtn.style.display = 'none';
    
    const nextBtn = document.getElementById('nextBtn');
    if (nextBtn) {
        nextBtn.onclick = () => {
            if (currentQuestion < quizQuestions.length - 1) {
                currentQuestion++;
                displayReviewQuestion();
            }
        };
    }
    
    const prevBtn = document.getElementById('prevBtn');
    if (prevBtn) {
        prevBtn.onclick = () => {
            if (currentQuestion > 0) {
                currentQuestion--;
                displayReviewQuestion();
            }
        };
    }
    
    // Add a back to results button
    const backButton = document.createElement('button');
    backButton.className = 'action-btn secondary';
    backButton.innerHTML = '<i class="fas fa-arrow-left"></i> Back to Results';
    backButton.style.marginLeft = 'auto';
    backButton.onclick = () => {
        document.getElementById('quizScreen').classList.remove('active');
        document.getElementById('resultsScreen').classList.add('active');
        if (submitBtn) submitBtn.style.display = 'block';
    };
    
    const actionDiv = document.querySelector('.question-actions');
    if (actionDiv && !document.getElementById('backToResultsBtn')) {
        backButton.id = 'backToResultsBtn';
        actionDiv.appendChild(backButton);
    }
}

function displayReviewQuestion() {
    const question = quizQuestions[currentQuestion];
    const userAnswer = userAnswers[currentQuestion];
    
    // Update question number in header
    document.getElementById('questionNum').textContent = currentQuestion + 1;
    document.getElementById('totalQuestions').textContent = quizQuestions.length;
    
    // Update progress bar
    const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    
    // Display question
    document.getElementById('questionText').textContent = question.question;
    document.getElementById('questionCategory').textContent = question.category || 'General';
    
    // Display options with correct/incorrect indicators
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    question.options.forEach((option, index) => {
        const optionDiv = document.createElement('div');
        optionDiv.className = 'option';
        
        // Check if this was the user's answer
        if (userAnswer === index) {
            if (index === question.answer) {
                optionDiv.classList.add('correct');
                optionDiv.innerHTML = `
                    <span class="option-text">${option}</span>
                    <i class="fas fa-check-circle" style="color: #10b981;"></i>
                `;
            } else {
                optionDiv.classList.add('wrong');
                optionDiv.innerHTML = `
                    <span class="option-text">${option}</span>
                    <i class="fas fa-times-circle" style="color: #ef4444;"></i>
                `;
            }
        } else if (index === question.answer) {
            // Show the correct answer
            optionDiv.classList.add('correct');
            optionDiv.innerHTML = `
                <span class="option-text">${option}</span>
                <i class="fas fa-check-circle" style="color: #10b981;"></i>
                <span style="font-size: 0.85em; color: #10b981; margin-left: 8px;">(Correct Answer)</span>
            `;
        } else {
            optionDiv.innerHTML = `<span class="option-text">${option}</span>`;
            optionDiv.style.opacity = '0.6';
        }
        
        optionsContainer.appendChild(optionDiv);
    });
    
    // Show explanation if available
    if (question.explanation) {
        const explanationDiv = document.createElement('div');
        explanationDiv.className = 'explanation-box';
        explanationDiv.innerHTML = `
            <div style="background: #1f2937; padding: 16px; border-radius: 8px; margin-top: 20px; border-left: 4px solid #3b82f6;">
                <h4 style="color: #60a5fa; margin: 0 0 8px 0; font-size: 14px; font-weight: 600;">
                    <i class="fas fa-info-circle"></i> Explanation
                </h4>
                <p style="color: #9ca3af; margin: 0; font-size: 14px; line-height: 1.6;">
                    ${question.explanation}
                </p>
            </div>
        `;
        optionsContainer.appendChild(explanationDiv);
    }
    
    // Update navigation buttons
    document.getElementById('prevBtn').disabled = currentQuestion === 0;
    document.getElementById('nextBtn').disabled = currentQuestion === quizQuestions.length - 1;
    
    // Update question grid
    updateQuestionGrid();
}
