# 🪨 Rock Paper Scissors ✂️

A responsive **Rock Paper Scissors** game built with **HTML, CSS, and vanilla JavaScript**. Play against the computer, see both moves as images, and track your score across page refreshes.

## ✨ Features

- **Player vs CPU:** Choose Rock, Paper, or Scissors and play against a randomly selected computer move.
- **Live feedback:** See win, loss, or draw messages with color-coded results.
- **Visual picks:** Separate player and CPU image cards with a small reveal animation.
- **Score tracking:** Player and CPU scores update after each non-draw round.
- **Persistent scores:** Browser `localStorage` saves scores across refreshes.
- **Reset confirmation:** Custom modal asks before clearing scores and selections; cancel, click outside, or press Escape to close it.
- **Fullscreen toggle:** Enter or exit fullscreen from the game page.
- **Responsive styling:** Layout adapts to different screen sizes.

## 🛠️ Built with

- HTML5
- CSS3 
- JavaScript (DOM manipulation, event listeners, Fullscreen API, `localStorage`)

## ▶️ Run locally

1. Clone or download this repository.
2. Keep the HTML, CSS, JavaScript, and `images/` folder together as shown below.
3. Open `web.html` in a browser. You can also serve the folder with a local development server such as VS Code Live Server.
4. Select a move to start playing!

## 🎮 How to play

1. Click or tap **Rock 🪨**, **Paper 📄**, or **Scissors ✂️**.
2. The computer picks a move at random.
3. Compare the picks and check the result:
   - Rock beats Scissors
   - Paper beats Rock
   - Scissors beats Paper
   - Matching moves result in a draw
4. Win a round to increase your score, or lose to increase the CPU score. Draws do not change the score.
5. Select **Reset Game** and confirm to clear the scores and return the pick cards to their placeholders.

## 📁 Project structure

```text
rock-paper-scissors/
├── web.html
├── style.css
├── logic.js
├── images/
│   ├── rock.png
│   ├── paper.png
│   ├── scissors.png
│   └── question.png
└── README.md
```

> **Note:** The interface references `images/question.png` for the initial/reset placeholders. Ensure this file exists, or update the path in the HTML and JavaScript to your placeholder image.

## 💾 Score persistence

Scores are stored locally in your browser under `userScore` and `cpuScore`. Refreshing the page keeps the scores; confirming a reset clears them. Scores are specific to the browser and storage used, not synchronized between devices.

## 📌 What this project demonstrates

- Creating and updating UI elements with the DOM
- Handling events and game logic in JavaScript
- Using browser APIs for local state and fullscreen mode
- Building responsive layouts and interactive feedback

---

Built as a front-end JavaScript project to practice DOM manipulation and create a fun, interactive browser game. 🎮
