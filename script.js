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
  'capacity building',
  'theory of change',
  'collective impact',
  'systems thinking',
  'best practice',
  'deep dive',
  'leverage synergies',
  'community-centred',
  'paradigm shift',
  'circle back on that',
  'unpack that',
  'align our efforts',
];

const CENTER = 12;
let cells = [];
let marked = new Set([CENTER]);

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
  for (let r = 0; r < 5; r++) {
    lines.push([r * 5, r * 5 + 1, r * 5 + 2, r * 5 + 3, r * 5 + 4]);
  }
  for (let c = 0; c < 5; c++) {
    lines.push([c, c + 5, c + 10, c + 15, c + 20]);
  }
  lines.push([0, 6, 12, 18, 24]);
  lines.push([4, 8, 12, 16, 20]);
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
    const count = marked.size - 1;
    statusEl.textContent = `${count} / 24 marked`;
    statusEl.classList.remove('bingo');
  }
}

function buildBoard() {
  const board = document.getElementById('board');
  board.innerHTML = '';
  marked = new Set([CENTER]);
  const shuffled = shuffle(PHRASES);

  for (let i = 0; i < 25; i++) {
    const cell = document.createElement('div');
    cell.className = 'cell';

    if (i === CENTER) {
      cell.textContent = 'FREE';
      cell.classList.add('free', 'marked');
    } else {
      const phraseIndex = i < CENTER ? i : i - 1;
      cell.textContent = shuffled[phraseIndex];
      cell.addEventListener('click', () => toggleCell(i, cell));
    }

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
