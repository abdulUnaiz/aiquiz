const allQuestions = [
  { question: "What does AI stand for?", options: ["Artificial Intelligence", "Automated Interface", "Automatic Integration", "Analytical Innovation"], answer: "Artificial Intelligence" },
  { question: "Which of these is a type of AI?", options: ["Narrow AI", "Wide AI", "Macro AI", "Superb AI"], answer: "Narrow AI" },
  { question: "Which language is most commonly used in AI development?", options: ["Python", "Java", "C++", "HTML"], answer: "Python" },
  { question: "What is Machine Learning?", options: ["Machines learning to dance", "A subset of AI where machines learn from data", "Learning how to operate machines", "A type of hardware"], answer: "A subset of AI where machines learn from data" },
  { question: "Which of the following is a real AI chatbot?", options: ["AlphaChat", "NeuralPal", "ChatGPT", "BotMania"], answer: "ChatGPT" },
  { question: "What does NLP stand for?", options: ["Neural Link Processing", "Natural Language Processing", "Network Level Programming", "Normal Learning Protocol"], answer: "Natural Language Processing" },
  { question: "What is the Turing Test?", options: ["A math test", "A way to determine AI intelligence", "A code review process", "None of the above"], answer: "A way to determine AI intelligence" },
  { question: "Which AI model is used in self-driving cars?", options: ["CNN", "RNN", "Decision Trees", "Naive Bayes"], answer: "CNN" },
  { question: "Which company developed ChatGPT?", options: ["Google", "Meta", "OpenAI", "Amazon"], answer: "OpenAI" },
  { question: "What is supervised learning?", options: ["AI learning without data", "Learning from labeled data", "Learning through images", "Self learning"], answer: "Learning from labeled data" },
  { question: "What is reinforcement learning?", options: ["Learning via punishments and rewards", "Learning from images", "Unsupervised learning", "None"], answer: "Learning via punishments and rewards" },
  { question: "Which of the following is NOT an AI application?", options: ["Face detection", "Spam filtering", "WordPad", "Voice assistants"], answer: "WordPad" },
  { question: "What is overfitting in AI?", options: ["Model fits too well to training data", "Model performs badly", "Training fails", "Under-optimization"], answer: "Model fits too well to training data" },
  { question: "What is an artificial neural network inspired by?", options: ["Bones", "Blood", "Human brain", "Robots"], answer: "Human brain" },
  { question: "GANs are used for?", options: ["Generating fake data", "Sorting data", "Filtering emails", "Cleaning datasets"], answer: "Generating fake data" },
  { question: "Which one is a Python library for AI?", options: ["NumPy", "Pandas", "TensorFlow", "Bootstrap"], answer: "TensorFlow" },
  { question: "What is the full form of CNN in AI?", options: ["Convolutional Neural Network", "Central Neural Node", "Control Neural Network", "Computer Network Node"], answer: "Convolutional Neural Network" },
  { question: "Which is a pre-trained language model?", options: ["GPT-3", "Tensor", "Keras", "Vue"], answer: "GPT-3" },
  { question: "Which AI system beat humans at Go?", options: ["AlphaGo", "DeepMind", "TensorGo", "IBM Watson"], answer: "AlphaGo" },
  { question: "Which domain is most impacted by AI?", options: ["Finance", "Healthcare", "Education", "All of the above"], answer: "All of the above" },
  { question: "AI that mimics human thinking is?", options: ["Strong AI", "Narrow AI", "Weak AI", "Open AI"], answer: "Strong AI" },
  { question: "Which is an unsupervised learning algorithm?", options: ["K-Means", "Linear Regression", "Logistic Regression", "Decision Trees"], answer: "K-Means" },
  { question: "Voice assistants use which AI domain?", options: ["Robotics", "Vision", "NLP", "AR"], answer: "NLP" },
  { question: "What is backpropagation?", options: ["Error correction in neural networks", "Data transfer", "Image processing", "None"], answer: "Error correction in neural networks" },
  { question: "AI ethics focus on?", options: ["Privacy", "Bias", "Transparency", "All of the above"], answer: "All of the above" }
];

let selectedQuestions = [];
let timerInterval;
const QUIZ_DURATION = 600;
let startTime; // To record when quiz started

function startQuiz() {
  const uid = document.getElementById('uid').value.trim();
  const usedUIDs = JSON.parse(localStorage.getItem('usedUIDs')) || {};
  const loginError = document.getElementById('loginError');

  if (!uid) {
    loginError.innerText = 'Please enter your UID.';
    return;
  }

  if (usedUIDs[uid]) {
    loginError.innerText = 'This UID has already been used.';
    return;
  }

  localStorage.setItem('currentUID', uid);
  selectedQuestions = getRandomQuestions(allQuestions, 25);
  showQuiz();
  startTimer(QUIZ_DURATION);
  startTime = Date.now();
}

function getRandomQuestions(questions, count) {
  return [...questions].sort(() => 0.5 - Math.random()).slice(0, count);
}

function showQuiz() {
  document.getElementById('login').classList.add('hidden');
  document.getElementById('quiz').classList.remove('hidden');

  const quizForm = document.getElementById('quizForm');
  quizForm.innerHTML = '';

  selectedQuestions.forEach((q, index) => {
    const div = document.createElement('div');
    div.innerHTML = `<p><strong>${index + 1}. ${q.question}</strong></p>`;
    q.options.forEach(opt => {
      div.innerHTML += `
        <label>
          <input type="radio" name="q${index}" value="${opt}" />
          ${opt}
        </label><br>`;
    });
    quizForm.appendChild(div);
  });

  quizForm.addEventListener('copy', e => e.preventDefault());
  quizForm.addEventListener('paste', e => e.preventDefault());
}

function submitQuiz() {
  clearInterval(timerInterval);
  const uid = localStorage.getItem('currentUID');
  const usedUIDs = JSON.parse(localStorage.getItem('usedUIDs')) || {};
  const form = document.forms['quizForm'];
  let score = 0;

  selectedQuestions.forEach((q, i) => {
    const selected = form[`q${i}`]?.value;
    if (selected === q.answer) score++;
  });

  // Calculate time taken in seconds
  const endTime = Date.now();
  const timeTakenSeconds = Math.round((endTime - startTime) / 1000);

  // Store score and time taken
  usedUIDs[uid] = {
    score: score,
    time: timeTakenSeconds
  };

  localStorage.setItem('usedUIDs', JSON.stringify(usedUIDs));

  document.getElementById('quiz').classList.add('hidden');
  document.getElementById('result').classList.remove('hidden');
  document.getElementById('scoreDisplay').innerText = `${score} / ${selectedQuestions.length}`;
}

function startTimer(duration) {
  let timeLeft = duration;
  const timerDisplay = document.getElementById('timer');

  timerInterval = setInterval(() => {
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;
    timerDisplay.textContent = `Time Left: ${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

    if (--timeLeft < 0) {
      clearInterval(timerInterval);
      alert("Time's up! Submitting your quiz.");
      submitQuiz();
    }
  }, 1000);
}

function showLeaderboard() {
  document.getElementById('result').classList.add('hidden');
  document.getElementById('leaderboard').classList.remove('hidden');

  const usedUIDs = JSON.parse(localStorage.getItem('usedUIDs')) || {};

  // Sort by score desc, then by time asc
  const sorted = Object.entries(usedUIDs).sort((a, b) => {
    if (b[1].score === a[1].score) {
      return a[1].time - b[1].time; // smaller time better
    }
    return b[1].score - a[1].score;
  });

  const list = document.getElementById('leaderboardList');
  list.innerHTML = '';

  sorted.forEach(([uid, data]) => {
    const minutes = Math.floor(data.time / 60);
    const seconds = data.time % 60;
    const timeStr = `${minutes}m ${seconds}s`;

    const li = document.createElement('li');
    li.innerText = `${uid} — ${data.score} points — Time: ${timeStr}`;
    list.appendChild(li);
  });
}

document.getElementById('uid').addEventListener('input', () => {
  document.getElementById('loginError').innerText = '';
});
