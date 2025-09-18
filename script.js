const board = document.getElementById("board");
const statusText = document.getElementById("status");
const scoreXText = document.getElementById("scoreX");
const scoreOText = document.getElementById("scoreO");

let currentPlayer = "X";
let gameOver = false;
let scoreX = 0;
let scoreO = 0;

// Initialize board
for (let i = 0; i < 9; i++) {
  const cell = document.createElement("div");
  cell.classList.add("cell");
  cell.addEventListener("click", () => handleClick(cell, i));
  board.appendChild(cell);
}

function handleClick(cell, index) {
  if (cell.textContent !== "" || gameOver) return;

  cell.textContent = currentPlayer;
  cell.classList.add("taken");

  if (checkWin()) {
    if (currentPlayer === "X") {
      scoreX++;
      scoreXText.textContent = scoreX;
    } else {
      scoreO++;
      scoreOText.textContent = scoreO;
    }

    if (scoreX === 5 || scoreO === 5) {
      statusText.textContent = `🎉 Player ${currentPlayer} wins the match!`;
      gameOver = true;
      return;
    } else {
      statusText.textContent = `Player ${currentPlayer} Wins! 🎉`;
      setTimeout(resetGame, 1500); // restart round
    }
    gameOver = true;
    return;
  } else if (isDraw()) {
    statusText.textContent = "It's a Draw! 🤝";
    setTimeout(resetGame, 1500); // restart round
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn`;
}

function checkWin() {
  const cells = document.querySelectorAll(".cell");
  const winPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];

  return winPatterns.some((pattern) => {
    return pattern.every((i) => cells[i].textContent === currentPlayer);
  });
}

function isDraw() {
  const cells = document.querySelectorAll(".cell");
  return [...cells].every((cell) => cell.textContent !== "");
}

function resetGame() {
  const cells = document.querySelectorAll(".cell");
  cells.forEach((cell) => {
    cell.textContent = "";
    cell.classList.remove("taken");
  });
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "Player X's turn";
}

function fullReset() {
  resetGame();
  scoreX = 0;
  scoreO = 0;
  scoreXText.textContent = "0";
  scoreOText.textContent = "0";
  statusText.textContent = "Player X's turn";
}
