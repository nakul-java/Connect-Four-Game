const rows = 6;
const cols = 7;
let board = [];
let currentPlayer = "red";
let gameOver = false;

const boardElement = document.getElementById("board");
const currentPlayerSpan = document.getElementById("currentPlayer");
const messageBox = document.getElementById("message");
const scoreRedSpan = document.getElementById("scoreRed");
const scoreYellowSpan = document.getElementById("scoreYellow");

let score = { red: 0, yellow: 0 };

// Initialize board
function createBoard() {
  board = Array.from({ length: rows }, () => Array(cols).fill(null));
  boardElement.innerHTML = "";

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.addEventListener("click", handleMove);
      boardElement.appendChild(cell);
    }
  }
}

function handleMove(e) {
  if (gameOver) return;

  const col = parseInt(e.target.dataset.col);
  for (let r = rows - 1; r >= 0; r--) {
    if (!board[r][col]) {
      board[r][col] = currentPlayer;
      placeDisc(r, col);
      if (checkWin(r, col)) {
        endGame(`${capitalize(currentPlayer)} wins!`);
        score[currentPlayer]++;
        updateScores();
      } else if (isDraw()) {
        endGame("It's a draw!");
      } else {
        switchPlayer();
      }
      return;
    }
  }
}

function placeDisc(r, c) {
  const cell = document.querySelector(
    `.cell[data-row="${r}"][data-col="${c}"]`
  );
  const disc = document.createElement("div");
  disc.classList.add("disc", currentPlayer);
  cell.appendChild(disc);
}

function switchPlayer() {
  currentPlayer = currentPlayer === "red" ? "yellow" : "red";
  currentPlayerSpan.textContent = capitalize(currentPlayer);
  currentPlayerSpan.className = currentPlayer;
}

function checkWin(r, c) {
  return (
    count(r, c, 1, 0) + count(r, c, -1, 0) > 2 ||
    count(r, c, 0, 1) + count(r, c, 0, -1) > 2 ||
    count(r, c, 1, 1) + count(r, c, -1, -1) > 2 ||
    count(r, c, 1, -1) + count(r, c, -1, 1) > 2
  );
}

function count(r, c, dr, dc) {
  let count = 0;
  let player = board[r][c];

  r += dr;
  c += dc;

  while (r >= 0 && r < rows && c >= 0 && c < cols && board[r][c] === player) {
    count++;
    r += dr;
    c += dc;
  }

  return count;
}

function isDraw() {
  return board.every(row => row.every(cell => cell !== null));
}

function endGame(text) {
  messageBox.textContent = text;
  messageBox.classList.remove("hidden");
  gameOver = true;
}

function resetGame() {
  gameOver = false;
  messageBox.classList.add("hidden");
  currentPlayer = "red";
  currentPlayerSpan.textContent = "Red";
  currentPlayerSpan.className = "red";
  createBoard();
}

function updateScores() {
  scoreRedSpan.textContent = score.red;
  scoreYellowSpan.textContent = score.yellow;
}

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

document.getElementById("resetBtn").addEventListener("click", resetGame);

// Start
createBoard();
