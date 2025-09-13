// js/result.js
const score = localStorage.getItem("quizScore");
const total = localStorage.getItem("totalQuestions");

const percent = Math.round((score / total) * 100);

document.getElementById("scoreText").textContent = `✅ You scored ${score} out of ${total}`;
document.getElementById("percentageText").textContent = `📊 Percentage: ${percent}%`;
