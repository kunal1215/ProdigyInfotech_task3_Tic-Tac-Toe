const board = document.getElementById('board');
const cells = document.querySelectorAll('.cell');
const statusDiv = document.getElementById('status');
const resetBtn = document.getElementById('reset');
const modeSelection = document.getElementById('mode-selection');
const pvpBtn = document.getElementById('pvp');
const pvaiBtn = document.getElementById('pvai');
const scoreboard = document.getElementById('scoreboard');
const scoreX = document.getElementById('score-x');
const scoreO = document.getElementById('score-o');

let boardState = Array(9).fill(null);
let currentTurn = 'x';
let gameMode = null; // 'pvp' or 'pvai'
const human = 'x';
const ai = 'o';

// Track cumulative wins
let wins = { x: 0, o: 0 };

// Winning combinations
const winningCombinations = [
  [0,1,2],[3,4,5],[6,7,8],
  [0,3,6],[1,4,7],[2,5,8],
  [0,4,8],[2,4,6]
];

function checkWin(player) {
  return winningCombinations.some(combo => combo.every(index => boardState[index] === player));
}

function checkDraw() {
  return boardState.every(cell => cell !== null);
}

function updateStatus(text){
  statusDiv.textContent = text;
}

function updateScoreboard(){
  scoreX.textContent = `X: ${wins.x}`;
  scoreO.textContent = `O: ${wins.o}`;
}

function aiMove() {
  const emptyIndices = boardState.map((val, idx) => val === null ? idx : null).filter(v => v !== null);
  if(emptyIndices.length === 0) return;

  const move = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
  boardState[move] = ai;
  cells[move].classList.add(ai);

  if(checkWin(ai)){
    updateStatus(`AI (${ai.toUpperCase()}) wins!`);
    wins[ai]++;
    updateScoreboard();
    return;
  } else if(checkDraw()){
    updateStatus("It's a draw!");
    return;
  }

  currentTurn = human;
  updateStatus(`${human.toUpperCase()}'s turn`);
}

function handleClick(e) {
  const index = e.target.dataset.index;
  if(boardState[index] !== null) return;

  if(gameMode === 'pvp'){
    boardState[index] = currentTurn;
    e.target.classList.add(currentTurn);

    if(checkWin(currentTurn)){
      updateStatus(`${currentTurn.toUpperCase()} wins!`);
      wins[currentTurn]++;
      updateScoreboard();
      return;
    } else if(checkDraw()){
      updateStatus("It's a draw!");
      return;
    }

    currentTurn = currentTurn === 'x' ? 'o' : 'x';
    updateStatus(`${currentTurn.toUpperCase()}'s turn`);

  } else if(gameMode === 'pvai'){
    if(currentTurn !== human) return;
    boardState[index] = human;
    e.target.classList.add(human);

    if(checkWin(human)){
      updateStatus(`${human.toUpperCase()} wins!`);
      wins[human]++;
      updateScoreboard();
      return;
    } else if(checkDraw()){
      updateStatus("It's a draw!");
      return;
    }

    currentTurn = ai;
    updateStatus("AI's turn");
    setTimeout(aiMove, 500);
  }
}

// Mode Selection / Switching
pvpBtn.addEventListener('click', () => startGame('pvp'));
pvaiBtn.addEventListener('click', () => startGame('pvai'));

function startGame(mode){
  gameMode = mode;
  board.style.display = 'grid';
  statusDiv.style.display = 'block';
  resetBtn.style.display = 'inline-block';
  scoreboard.style.display = 'block';

  // Reset board for new mode
  boardState = Array(9).fill(null);
  cells.forEach(cell => cell.classList.remove('x','o'));

  currentTurn = 'x';
  updateStatus(`${currentTurn.toUpperCase()}'s turn`);
}

resetBtn.addEventListener('click', () => {
  boardState = Array(9).fill(null);
  cells.forEach(cell => cell.classList.remove('x','o'));
  currentTurn = 'x';
  updateStatus(`${currentTurn.toUpperCase()}'s turn`);
});

board.addEventListener('click', handleClick);

function updateStatus(text){
  statusDiv.textContent = text;

  // Change background based on turn
  if(text.includes("X's turn")){
    document.body.style.background = '#ffcc00'; // dark yellow
  } else if(text.includes("O's turn") || text.includes("AI's turn")){
    document.body.style.background = '#4e9eff'; // light blue
  }
}
