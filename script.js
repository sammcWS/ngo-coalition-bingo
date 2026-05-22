const PHRASES = [
  'stakeholder alignment',
  'at scale',
  'evidence base',
  "we've been doing this for 20 years",
  'holistic approach',
  'trusted messenger',
  "let's table that",
  'greater than the sum of our parts',
  'move the needle',
  'actionable insights',
  'low-hanging fruit',
  "we're excited to announce",
];

const COLS = 4;
const ROWS = 3;
const TOTAL = COLS * ROWS;
let cells = [];
let marked = new Set();

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function getWinningLines() {
  const lines = [];
  for (let r = 0; r < ROWS; r++) {
    lines.push(Array.from({ length: COLS }, (_, c) => r * COLS + c));
  }
  for (let c = 0; c < COLS; c++) {
    lines.push(Array.from({ length: ROWS }, (_, r) => r * COLS + c));
  }
  return lines;
}

function checkBingo() {
  const lines = getWinningLines();
  const completedLines = [];
  for (const line of lines) {
    if (line.every(i => marked.has(i))) {
      completedLines.push(line);
    }
  }
  return completedLines;
}

function updateStatus() {
  const statusEl = document.getElementById('status');
  const completedLines = checkBingo();
  const winCells = new Set(completedLines.flat());

  document.querySelectorAll('.cell').forEach((el, i) => {
    el.classList.toggle('in-line', winCells.has(i));
  });

  if (completedLines.length > 0) {
    const label = completedLines.length === 1 ? 'BINGO!' : `BINGO x${completedLines.length}!`;
    statusEl.textContent = label;
    statusEl.classList.add('bingo');
  } else {
    statusEl.textContent = `${marked.size} / ${TOTAL} marked`;
    statusEl.classList.remove('bingo');
  }
}

function buildBoard() {
  const board = document.getElementById('board');
  board.innerHTML = '';
  marked = new Set();
  const shuffled = shuffle(PHRASES);

  for (let i = 0; i < TOTAL; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';
    cell.textContent = shuffled[i];
    cell.addEventListener('click', () => toggleCell(i, cell));
    board.appendChild(cell);
    cells[i] = cell;
  }

  updateStatus();
}

function toggleCell(index, cell) {
  if (marked.has(index)) {
    marked.delete(index);
    cell.classList.remove('marked');
  } else {
    marked.add(index);
    cell.classList.add('marked');
  }
  updateStatus();
}

document.getElementById('reset').addEventListener('click', buildBoard);
buildBoard();
