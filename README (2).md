# JavaScript Console Quiz Game

A quiz game that runs entirely in the browser console. It uses `prompt()` for input and `alert()` for feedback. There is no HTML and no DOM manipulation.

## How to run
1. Open any browser and press `F12` (or `Ctrl+Shift+J`) to open DevTools.
2. Go to the **Console** tab.
3. Open `quiz.js`, copy the whole file, paste it into the console and press **Enter**.
4. Answer each prompt, read the feedback alert, and see your final score at the end.

(If Chrome blocks pasting, type `allow pasting` in the console first.)

## Requirements covered
| Requirement | Where in `quiz.js` |
|---|---|
| `quizQuestions` array of `{question, answer}` objects | top of file (10 questions, minimum is 5) |
| `runQuiz()` function holds the quiz logic | main function |
| `score` variable initialised to 0 inside the function | first line of `runQuiz()` |
| `for` loop over the questions | `for (let i = 0; ...)` |
| `prompt()` to ask and store the answer | `userAnswer` variable |
| `toLowerCase()` and `trim()` on the input | `normalize()` helper |
| `if` statement to check answer, `score++` if correct | inside the loop |
| Immediate `alert()` feedback (shows the correct answer when wrong) | inside the loop |
| Final score out of total shown with `alert()` | end of `runQuiz()` |

## Improvements implemented
- **More questions:** 10 questions, with the first five matching the expected output.
- **Multiple choice:** questions with `options` show A–D choices. The participant can type the letter or the answer text.
- **Timer:** 30 seconds per question (`TIME_LIMIT_SECONDS`). Because `prompt()` blocks the page, the time taken is measured with `Date.now()`. An answer given after the limit scores no point.
- **Hints:** a wrong answer shows the correct answer plus a custom hint.
- **High score:** saved with `localStorage` and shown at the start and end of each game.
- **Restart and score-based messages:** a `confirm()` asks to play again, and the final alert shows a message based on the percentage scored.
- **Cancel handling:** pressing Cancel ends the quiz early and shows the score so far.

## Files
- `quiz.js`: the complete quiz program
- `README.md`: this file

## Submission
Push `quiz.js` and `README.md` to a GitHub repository and share the link with the faculty:
```
git init
git add quiz.js README.md
git commit -m "Add JavaScript console quiz"
git branch -M main
git remote add origin <your-repo-url>
git push -u origin main
```
