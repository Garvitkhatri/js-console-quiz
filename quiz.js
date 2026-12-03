// ============================================================
//  JavaScript Console Quiz Game
//  Run: open browser console (F12 > Console), paste this whole
//  file, press Enter. Answer each prompt() and read each alert().
//  No HTML or DOM manipulation is used.
// ============================================================

// ---------- Settings ----------
const TIME_LIMIT_SECONDS = 30;          // timer for each question
const HIGH_SCORE_KEY = "quizHighScore"; // localStorage key

// ---------- Quiz questions array ----------
// Each item: question, answer (required); options + hint (optional).
// If "options" is present the question is multiple choice, otherwise
// the participant types the answer.
const quizQuestions = [
  { question: "What is the capital of France?", answer: "paris",
    hint: "It is home to the Eiffel Tower." },
  { question: "Which planet is known as the Red Planet?", answer: "mars",
    hint: "It is named after the Roman god of war." },
  { question: "What is 5 + 7?", answer: "12",
    hint: "Think of a dozen." },
  { question: "Who is President of Russia?", answer: "vladimir putin",
    hint: "He has led the country since 2000 (apart from 2008-2012 as PM)." },
  { question: "Which language is used for web development?", answer: "javascript",
    hint: "It runs in the browser and is the language of this quiz." },
  { question: "Which language adds structure and content to a web page?",
    options: ["CSS", "HTML", "SQL", "Python"], answer: "html",
    hint: "The 'H' stands for HyperText." },
  { question: "Which keyword declares a constant in JavaScript?",
    options: ["var", "let", "const", "static"], answer: "const",
    hint: "Its value cannot be reassigned." },
  { question: "Which method converts a string to lowercase?",
    options: ["toLower()", "toLowerCase()", "lowerCase()", "small()"], answer: "tolowercase()",
    hint: "It is camelCase and ends with 'Case()'." },
  { question: "What does AI stand for?", answer: "artificial intelligence",
    hint: "The first word means 'man-made'." },
  { question: "Which symbol is used for strict equality in JavaScript?",
    options: ["=", "==", "===", "=>"], answer: "===",
    hint: "It compares both value and type." }
];

// ---------- Helper functions ----------

// Normalize text so comparison ignores case and extra spaces.
function normalize(text) {
  return String(text).toLowerCase().trim();
}

// Build the text shown in the prompt() for one question.
function buildPromptText(item, number, total) {
  let text = "Question " + number + " of " + total + " (" + TIME_LIMIT_SECONDS + "s limit)\n\n" + item.question;
  if (item.options) {
    const letters = ["A", "B", "C", "D", "E", "F"];
    text += "\n";
    for (let j = 0; j < item.options.length; j++) {
      text += "\n" + letters[j] + ") " + item.options[j];
    }
    text += "\n\nType the letter or the answer.";
  }
  return text;
}

// Turn the participant's input into a comparable answer.
// For multiple choice, a letter (a/b/c/d) maps to its option text.
function resolveAnswer(item, rawInput) {
  const cleaned = normalize(rawInput);
  if (item.options && cleaned.length === 1) {
    const index = cleaned.charCodeAt(0) - 97; // 'a' -> 0
    if (index >= 0 && index < item.options.length) {
      return normalize(item.options[index]);
    }
  }
  return cleaned;
}

// Score-based message shown with the final score.
function getScoreMessage(score, total) {
  const percent = (score / total) * 100;
  if (percent === 100) return "Perfect score! Outstanding!";
  if (percent >= 80) return "Excellent work!";
  if (percent >= 60) return "Good job! Keep practising.";
  if (percent >= 40) return "Not bad, but there is room to improve.";
  return "Keep learning and try again!";
}

// High score stored in localStorage (wrapped so it never crashes the quiz).
function loadHighScore() {
  try {
    const saved = localStorage.getItem(HIGH_SCORE_KEY);
    return saved === null ? 0 : Number(saved);
  } catch (e) {
    return 0;
  }
}

function saveHighScore(score) {
  try {
    localStorage.setItem(HIGH_SCORE_KEY, String(score));
  } catch (e) {
    // storage unavailable: ignore
  }
}

// ---------- Main quiz function ----------
function runQuiz() {
  let score = 0; // Initialize score
  const total = quizQuestions.length;
  const highScore = loadHighScore();

  alert("Welcome to the JavaScript Quiz!\n\n" + total + " questions, " +
        TIME_LIMIT_SECONDS + " seconds each.\nCurrent high score: " + highScore + "/" + total);

  // Loop through every question
  for (let i = 0; i < quizQuestions.length; i++) {
    const item = quizQuestions[i];

    // Take user input (and time it)
    const startTime = Date.now();
    const userAnswer = prompt(buildPromptText(item, i + 1, total));
    const secondsTaken = (Date.now() - startTime) / 1000;

    // Cancel pressed -> end the quiz early
    if (userAnswer === null) {
      alert("Quiz cancelled. Score so far: " + score + " out of " + total);
      return score;
    }

    // Timer check: too slow means no point
    if (secondsTaken > TIME_LIMIT_SECONDS) {
      alert("Time's up! You took " + Math.round(secondsTaken) + "s (limit " +
            TIME_LIMIT_SECONDS + "s).\nThe correct answer is: " + displayAnswer(item));
      continue;
    }

    // Normalize input (toLowerCase + trim) and check the answer
    if (resolveAnswer(item, userAnswer) === normalize(item.answer)) {
      alert("Correct!");
      score++;
    } else {
      alert("Wrong! The correct answer is: " + displayAnswer(item) + "\nHint: " + item.hint);
    }
  }

  // Show final score
  let finalMessage = "Quiz Over! Your final score is " + score + " out of " + total +
                     "\n" + getScoreMessage(score, total);

  if (score > highScore) {
    saveHighScore(score);
    finalMessage += "\n\nNew high score!";
  } else {
    finalMessage += "\n\nHigh score: " + highScore + "/" + total;
  }
  alert(finalMessage);
  console.log("Final score: " + score + "/" + total);

  // Restart option
  if (confirm("Do you want to play again?")) {
    return runQuiz();
  }
  alert("Thanks for playing!");
  return score;
}

// Show the answer in its proper (original) spelling.
function displayAnswer(item) {
  if (item.options) {
    for (let j = 0; j < item.options.length; j++) {
      if (normalize(item.options[j]) === normalize(item.answer)) return item.options[j];
    }
  }
  return item.answer;
}

// Start the quiz
runQuiz();
