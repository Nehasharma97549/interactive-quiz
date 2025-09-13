// 🔸 Quiz Questions Array
const quizData = [
  {
    question: "Which tag is used to display a paragraph in HTML?",
    options: ["<head>", "<p>", "<body>", "<div>"],
    correct: 1,
  },
  {
    question: "Which CSS property is used to change text color?",
    options: ["text-color", "color", "font-color", "foreground"],
    correct: 1,
  },
  {
    question: "What does DOM stand for in JavaScript?",
    options: [
      "Document Object Model",
      "Data Object Management",
      "Display Output Mode",
      "Digital Object Mapper",
    ],
    correct: 0,
  },
  {
    question: "Which method adds a new element to the end of an array in JS?",
    options: ["push()", "append()", "add()", "insert()"],
    correct: 0,
  },
  {
    question: "Which attribute is used to link an external CSS file in HTML?",
    options: ["src", "href", "link", "rel"],
    correct: 1,
  },
  {
    question: "How do you declare a constant variable in JavaScript?",
    options: ["let", "var", "const", "define"],
    correct: 2,
  },
  {
    question: "Which HTML tag creates a clickable link?",
    options: ["<link>", "<a>", "<href>", "<url>"],
    correct: 1,
  },
  {
    question: "Which CSS property is used for spacing between lines?",
    options: ["line-height", "text-spacing", "letter-spacing", "line-spacing"],
    correct: 0,
  },
  {
    question: "What does '===' mean in JavaScript?",
    options: [
      "Assignment",
      "Equal in value",
      "Equal in value and type",
      "Compare references only",
    ],
    correct: 2,
  },
  {
    question: "Which of the following is NOT a JavaScript data type?",
    options: ["Boolean", "String", "Character", "Number"],
    correct: 2,
  },
];

// 🔸 Variables
let currentQuestion = 0;
let score = 0;

const questionCounter = document.getElementById("question-counter");
const questionText = document.getElementById("questionText");
const optionsDiv = document.getElementById("options");
const nextBtn = document.getElementById("nextBtn");

// 🔸 Load first question
loadQuestion();

function loadQuestion() {
  const q = quizData[currentQuestion];
  questionCounter.textContent = `Question ${currentQuestion + 1} of ${quizData.length}`;
  questionText.textContent = q.question;

  optionsDiv.innerHTML = "";

  q.options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.classList.add("option-btn");
    btn.addEventListener("click", () => selectOption(btn, idx));
    optionsDiv.appendChild(btn);
  });

  nextBtn.disabled = true;
}

// 🔸 Handle Option Selection
function selectOption(button, idx) {
  const allBtns = document.querySelectorAll(".option-btn");
  allBtns.forEach(btn => btn.classList.remove("selected", "wrong"));

  if (idx === quizData[currentQuestion].correct) {
    button.classList.add("selected"); // ✅ yellow (correct)
  } else {
    button.classList.add("wrong"); // ❌ red (wrong)
  }

  nextBtn.disabled = false;
  button.dataset.selected = idx;
}

// 🔸 Handle Next
nextBtn.addEventListener("click", () => {
  const selectedBtn = document.querySelector(".option-btn.selected, .option-btn.wrong");
  const selectedIdx = parseInt(selectedBtn?.dataset.selected);

  if (selectedIdx === quizData[currentQuestion].correct) {
    score++;
  }

  currentQuestion++;

  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    // 🔚 Store score & redirect
    localStorage.setItem("quizScore", score);
    localStorage.setItem("totalQuestions", quizData.length);
    window.location.href = "result.html";
  }
});
