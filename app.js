let gameSeq = [];
let userSeq = [];
let colors = ["red", "yellow", "green", "purple"];

let started = false;
let level = 0;
let highScore = Number(localStorage.getItem("simonHighScore")) || 0;

let statusText = document.querySelector("#status");
let levelText = document.querySelector("#level");
let highScoreText = document.querySelector("#high-score");
let startBtn = document.querySelector("#start-btn");
let allBtns = document.querySelectorAll(".btn");

highScoreText.innerText = highScore;

// Start game from button click or any key press
startBtn.addEventListener("click", startGame);

document.addEventListener("keydown", function () {
  if (!started) {
    startGame();
  }
});

function startGame() {
  if (started) return;
  started = true;
  startBtn.disabled = true;
  statusText.innerText = "Watch the pattern...";
  levelUp();
}

function gameFlash(btn) {
  btn.classList.add("flash");
  setTimeout(function () {
    btn.classList.remove("flash");
  }, 300);
}

function userFlash(btn) {
  btn.classList.add("user-flash");
  setTimeout(function () {
    btn.classList.remove("user-flash");
  }, 200);
}

function levelUp() {
  userSeq = [];
  level++;
  levelText.innerText = level;

  let randIdx = Math.floor(Math.random() * colors.length);
  let randColor = colors[randIdx];
  let randBtn = document.querySelector(`.${randColor}`);

  gameSeq.push(randColor);
  gameFlash(randBtn);
  statusText.innerText = `Level ${level} — repeat the pattern`;
}

function checkAnswer(idx) {
  if (userSeq[idx] === gameSeq[idx]) {
    if (userSeq.length === gameSeq.length) {
      if (level > highScore) {
        highScore = level;
        highScoreText.innerText = highScore;
        localStorage.setItem("simonHighScore", highScore);
      }
      setTimeout(levelUp, 800);
    }
  } else {
    statusText.innerHTML = `Game Over! Score: <strong>${level - 1}</strong>. Press Start or any key to restart.`;
    document.body.classList.add("game-over");
    setTimeout(function () {
      document.body.classList.remove("game-over");
    }, 250);
    resetGame();
  }
}

function handleBtnPress() {
  if (!started) return;

  let btn = this;
  userFlash(btn);

  let userColor = btn.getAttribute("id");
  userSeq.push(userColor);

  checkAnswer(userSeq.length - 1);
}

for (let btn of allBtns) {
  btn.addEventListener("click", handleBtnPress);
}

function resetGame() {
  started = false;
  gameSeq = [];
  userSeq = [];
  level = 0;
  levelText.innerText = 0;
  startBtn.disabled = false;
  startBtn.innerText = "Play Again";
}
