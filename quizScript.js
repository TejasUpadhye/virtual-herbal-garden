// Example question pool (replace/add more for real quiz)
const questionPool = [
  {
    question: "Which plant is known as the 'Queen of Herbs' in Ayurveda?",
    options: ["Tulsi", "Ashwagandha", "Turmeric", "Clove"],
    answer: "Tulsi"
  },
  {
    question: "Which plant is famous for its anti-inflammatory properties?",
    options: ["Cardamom", "Turmeric", "Cinnamon", "Clove"],
    answer: "Turmeric"
  },
  {
    question: "Which plant is used for dental health and pain relief?",
    options: ["Clove", "Tulsi", "Ashwagandha", "Cinnamon"],
    answer: "Clove"
  },
  {
    question: "Which plant is called 'Indian Winter Cherry'?",
    options: ["Ashwagandha", "Tulsi", "Cardamom", "Turmeric"],
    answer: "Ashwagandha"
  },
  {
    question: "Which plant is commonly used for digestive health?",
    options: ["Cardamom", "Turmeric", "Tulsi", "Clove"],
    answer: "Cardamom"
  },
  {
    question: "Which plant is used for blood sugar control?",
    options: ["Cinnamon", "Tulsi", "Ashwagandha", "Cardamom"],
    answer: "Cinnamon"
  },
  {
    question: "Which plant is known for stress relief and sleep improvement?",
    options: ["Ashwagandha", "Turmeric", "Clove", "Tulsi"],
    answer: "Ashwagandha"
  },
  {
    question: "Which plant is used as a breath freshener?",
    options: ["Cardamom", "Cinnamon", "Turmeric", "Tulsi"],
    answer: "Cardamom"
  },
  {
    question: "Which plant is sacred in Ayurveda?",
    options: ["Tulsi", "Turmeric", "Clove", "Ashwagandha"],
    answer: "Tulsi"
  },
  {
    question: "Which plant may interact with blood thinners?",
    options: ["Turmeric", "Tulsi", "Cardamom", "Cinnamon"],
    answer: "Turmeric"
  },
  {
    question: "Which plant is used for joint pain and inflammation?",
    options: ["Turmeric", "Tulsi", "Cardamom", "Ashwagandha"],
    answer: "Turmeric"
  },
  {
    question: "Which plant is generally safe but may cause heartburn in excess?",
    options: ["Cardamom", "Clove", "Turmeric", "Cinnamon"],
    answer: "Cardamom"
  },
  {
    question: "Which plant is used for diabetes management?",
    options: ["Cinnamon", "Tulsi", "Ashwagandha", "Clove"],
    answer: "Cinnamon"
  },
  {
    question: "Which plant is not recommended during pregnancy?",
    options: ["Ashwagandha", "Tulsi", "Turmeric", "Clove"],
    answer: "Ashwagandha"
  },
  {
    question: "Which plant is known for its adaptogenic properties?",
    options: ["Tulsi", "Ashwagandha", "Turmeric", "Cardamom"],
    answer: "Ashwagandha"
  },
  {
    question: "Which plant is used for bad breath?",
    options: ["Cardamom", "Clove", "Turmeric", "Tulsi"],
    answer: "Cardamom"
  },
  {
    question: "Which plant can cause mouth sensitivity?",
    options: ["Clove", "Tulsi", "Ashwagandha", "Cinnamon"],
    answer: "Clove"
  },
  {
    question: "Which plant is used for respiratory health?",
    options: ["Tulsi", "Cardamom", "Turmeric", "Clove"],
    answer: "Tulsi"
  },
  {
    question: "Which plant is used for skin conditions?",
    options: ["Turmeric", "Tulsi", "Ashwagandha", "Cardamom"],
    answer: "Turmeric"
  },
  {
    question: "Which plant is used for anxiety?",
    options: ["Ashwagandha", "Tulsi", "Turmeric", "Clove"],
    answer: "Ashwagandha"
  },
  {
    question: "Which plant is used for fever?",
    options: ["Tulsi", "Cardamom", "Turmeric", "Clove"],
    answer: "Tulsi"
  },
  {
    question: "Which plant is used for digestive issues?",
    options: ["Cardamom", "Turmeric", "Tulsi", "Clove"],
    answer: "Cardamom"
  },
  {
    question: "Which plant is used for arthritis?",
    options: ["Ashwagandha", "Tulsi", "Turmeric", "Clove"],
    answer: "Ashwagandha"
  },
  {
    question: "Which plant is used for nausea?",
    options: ["Clove", "Tulsi", "Ashwagandha", "Cinnamon"],
    answer: "Clove"
  },
  {
    question: "Which plant is used for immunity?",
    options: ["Tulsi", "Cardamom", "Turmeric", "Clove"],
    answer: "Tulsi"
  }
];

function getRandomQuestions(pool, count) {
  const shuffled = pool.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

const quizLength = 15;
const quizTime = 10 * 60; // 10 minutes in seconds
let timeLeft = quizTime;
let timerInterval;
let questions = getRandomQuestions(questionPool, quizLength);
let currentQuestion = 0;
let userAnswers = Array(quizLength).fill("");

function renderQuiz() {
  const container = document.getElementById('quiz-questions');
  container.innerHTML = '';
  const q = questions[currentQuestion];
  const qDiv = document.createElement('div');
  qDiv.className = 'quiz-question-block';
  qDiv.innerHTML = `
    <div class="quiz-question"><b>Q${currentQuestion + 1}:</b> ${q.question}</div>
    <div class="quiz-options">
      ${q.options.map(opt => `
        <label><input type="radio" name="q${currentQuestion}" value="${opt}" ${userAnswers[currentQuestion] === opt ? 'checked' : ''}> ${opt}</label>
      `).join('')}
    </div>
  `;
  container.appendChild(qDiv);
  document.getElementById('question-counter').textContent = `Question ${currentQuestion + 1} of ${quizLength}`;
  document.getElementById('prev-btn').disabled = currentQuestion === 0;
  document.getElementById('next-btn').disabled = currentQuestion === quizLength - 1;
  document.getElementById('submit-btn').style.display = currentQuestion === quizLength - 1 ? 'inline-block' : 'none';
  
    // Render question palette
    const palette = document.getElementById('question-palette');
    palette.innerHTML = '';
    for (let i = 0; i < quizLength; i++) {
      const btn = document.createElement('button');
      btn.textContent = i + 1;
      btn.className = 'quiz-btn';
      btn.style.padding = '6px 12px';
      btn.style.fontWeight = '700';
      // Color logic:
      // Current: light green
      // Attempted: dark green
      // Skipped: purple
      // Default: dark background
      if (i === currentQuestion) {
        btn.style.background = '#b6e2a1';
        btn.style.color = '#263a27';
      } else if (userAnswers[i]) {
        btn.style.background = '#228B22'; // dark green
        btn.style.color = '#fff';
      } else {
        btn.style.background = '#7c3aed'; // purple for skipped
        btn.style.color = '#fff';
      }
      btn.style.border = 'none';
      btn.style.outline = 'none';
      btn.style.fontSize = '1rem';
      btn.style.cursor = 'pointer';
      btn.style.borderRadius = '50%';
      btn.onclick = function() {
        saveAnswer();
        currentQuestion = i;
        renderQuiz();
      };
      palette.appendChild(btn);
    }
}

function saveAnswer() {
  const radios = document.querySelectorAll(`input[name='q${currentQuestion}']`);
  radios.forEach(r => {
    if (r.checked) userAnswers[currentQuestion] = r.value;
  });
}

document.getElementById('prev-btn').addEventListener('click', function() {
  saveAnswer();
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuiz();
  }
});

document.getElementById('next-btn').addEventListener('click', function() {
  saveAnswer();
  if (currentQuestion < quizLength - 1) {
    currentQuestion++;
    renderQuiz();
  }
});

function startTimer() {
  timerInterval = setInterval(() => {
    timeLeft--;
    const min = Math.floor(timeLeft / 60);
    const sec = timeLeft % 60;
    document.getElementById('quiz-timer').textContent = `Time left: ${min}:${sec.toString().padStart(2, '0')}`;
    if (timeLeft <= 0) {
      clearInterval(timerInterval);
      submitQuiz();
    }
  }, 1000);
}

function submitQuiz() {
  clearInterval(timerInterval);
  saveAnswer();
  let score = 0;
  let unanswered = 0;
  // Show all questions and answers
  const container = document.getElementById('quiz-questions');
  container.innerHTML = '';
  questions.forEach((q, idx) => {
    const qDiv = document.createElement('div');
    qDiv.className = 'quiz-question-block';
    qDiv.innerHTML = `
      <div class="quiz-question"><b>Q${idx + 1}:</b> ${q.question}</div>
      <div class="quiz-options">
        ${q.options.map(opt => {
          let checked = userAnswers[idx] === opt ? 'checked' : '';
          let correct = opt === q.answer;
          let wrong = checked && !correct;
          let style = '';
          if (correct) style = 'background:#2ecc40;color:#fff;';
          else if (wrong) style = 'background:#e74c3c;color:#fff;';
          else style = 'opacity:0.7;';
          return `<label style='${style}'><input type="radio" name="q${idx}" value="${opt}" ${checked} disabled> ${opt}</label>`;
        }).join('')}
      </div>
    `;
    container.appendChild(qDiv);
    if (!userAnswers[idx]) unanswered++;
    if (userAnswers[idx] === q.answer) score++;
  });
  let resultMsg = `You scored ${score} out of ${quizLength}!`;
  if (unanswered > 0) {
    resultMsg += `\nYou left ${unanswered} question(s) unanswered.`;
  }
  document.getElementById('quiz-result').textContent = resultMsg;
  document.getElementById('submit-btn').disabled = true;
  document.getElementById('prev-btn').disabled = true;
  document.getElementById('next-btn').disabled = true;
  document.getElementById('question-counter').textContent = 'Quiz Complete';
  
    // Update question palette with result colors
    const palette = document.getElementById('question-palette');
    palette.innerHTML = '';
    for (let i = 0; i < quizLength; i++) {
      const btn = document.createElement('button');
      btn.textContent = i + 1;
      btn.className = 'quiz-btn';
      btn.style.padding = '6px 12px';
      btn.style.fontWeight = '700';
      btn.style.border = 'none';
      btn.style.outline = 'none';
      btn.style.fontSize = '1rem';
      btn.style.cursor = 'pointer';
      btn.style.borderRadius = '50%';
      // Color logic after submit:
      // Correct: dark green
      // Wrong: red
      // Skipped: purple
      // Current: light green
      if (userAnswers[i] === questions[i].answer) {
        btn.style.background = '#228B22'; // dark green
        btn.style.color = '#fff';
      } else if (userAnswers[i]) {
        btn.style.background = '#e74c3c'; // red for wrong
        btn.style.color = '#fff';
      } else {
        btn.style.background = '#7c3aed'; // purple for skipped
        btn.style.color = '#fff';
      }
      if (i === currentQuestion) {
        btn.style.background = '#b6e2a1';
        btn.style.color = '#263a27';
      }
      palette.appendChild(btn);
    }
}

document.getElementById('quiz-form').addEventListener('submit', function(e) {
  e.preventDefault();
  submitQuiz();
});

renderQuiz();
startTimer();
