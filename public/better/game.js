const canvas = document.querySelector('#game-canvas');
const ctx = canvas.getContext('2d');
const startOverlay = document.querySelector('[data-start-overlay]');
const startButton = document.querySelector('[data-start-game]');
const dialogueBox = document.querySelector('[data-dialogue]');
const statusText = document.querySelector('[data-redirect-status]');
const keepPlayingButton = document.querySelector('[data-keep-playing]');

const TILE = 16;
const COLS = 30;
const ROWS = 20;
const REDIRECT_URL = 'https://sarthi.fly/';

const colors = {
  grassA: '#1f4b2e',
  grassB: '#285f38',
  grassC: '#347348',
  path: '#b8923b',
  pathDark: '#8a6828',
  treeDark: '#071b10',
  tree: '#126032',
  treeHi: '#2fa85b',
  trunk: '#5b351e',
  stone: '#b7b29a',
  stoneDark: '#575844',
  roof: '#263f66',
  wall: '#d8c99b',
  window: '#ffd41f',
  black: '#050806',
  white: '#f2ffe9',
  yellow: '#ffd41f',
  green: '#53ff8a',
};

const interactables = [
  {
    x: 5, y: 4, kind: 'sign', label: 'AI',
    text: 'AI SYSTEMS: Sarthi builds practical tools that turn rough workflows into working software.',
  },
  {
    x: 23, y: 4, kind: 'sign', label: 'PAY',
    text: 'AGENT PAYMENTS: payment rails, transaction records, and settlement for software agents.',
  },
  {
    x: 5, y: 13, kind: 'sign', label: '5X',
    text: '5X FOUNDER: five founder reps. Many lessons. Still shipping.',
  },
  {
    x: 23, y: 15, kind: 'terminal', label: 'GO',
    text: 'This terminal points to the working proof. Use the yellow ENTER SARTHIII.FLY button when ready.',
  },
  {
    x: 14, y: 9, kind: 'creature', label: 'BUG',
    text: 'A small context creature appears. It eats scattered project notes and leaves one clean decision.',
  },
  {
    x: 24, y: 11, kind: 'creature', label: 'SYS',
    text: 'A system sprite hums. It asks for scope, proof, and a working first slice.',
  },
];

const player = {
  x: 7,
  y: 7,
  px: 7 * TILE,
  py: 7 * TILE,
  dir: 'down',
  moving: null,
};

const state = {
  mode: 'title',
  keys: new Set(),
  lastFrame: 0,
  discovered: new Set(),
  activeDialogue: null,
};

const solidRects = [
  { x: 0, y: 0, w: COLS, h: 1 },
  { x: 0, y: ROWS - 1, w: COLS, h: 1 },
  { x: 0, y: 0, w: 1, h: ROWS },
  { x: COLS - 1, y: 0, w: 1, h: ROWS },
  { x: 3, y: 2, w: 3, h: 1 },
  { x: 11, y: 2, w: 4, h: 2 },
  { x: 20, y: 2, w: 3, h: 1 },
  { x: 3, y: 9, w: 4, h: 2 },
  { x: 18, y: 8, w: 3, h: 2 },
  { x: 9, y: 12, w: 5, h: 3 },
  { x: 25, y: 14, w: 3, h: 3 },
  { x: 16, y: 16, w: 5, h: 1 },
];

const pathTiles = new Set();
for (let x = 2; x < 28; x += 1) pathTiles.add(`${x},7`);
for (let y = 3; y < 18; y += 1) pathTiles.add(`7,${y}`);
for (let y = 7; y < 16; y += 1) pathTiles.add(`22,${y}`);
for (let x = 7; x < 23; x += 1) pathTiles.add(`${x},15`);

const objectTiles = new Map(interactables.map(item => [`${item.x},${item.y}`, item]));

let avatarReady = false;
const avatar = new Image();
avatar.onload = () => { avatarReady = true; draw(); };
avatar.onerror = () => { avatarReady = false; draw(); };
avatar.src = '/nftgrok.png';
document.fonts?.ready.then(draw);

function hash(x, y) {
  return (x * 73856093) ^ (y * 19349663);
}

function keyFor(x, y) {
  return `${x},${y}`;
}

function isSolid(x, y) {
  if (objectTiles.has(keyFor(x, y))) return true;
  return solidRects.some(rect => (
    x >= rect.x && x < rect.x + rect.w && y >= rect.y && y < rect.y + rect.h
  ));
}

function drawTile(x, y, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x * TILE, y * TILE, TILE, TILE);
}

function drawGrass() {
  for (let y = 0; y < ROWS; y += 1) {
    for (let x = 0; x < COLS; x += 1) {
      drawTile(x, y, (x + y) % 2 === 0 ? colors.grassA : colors.grassB);
      const h = Math.abs(hash(x, y));
      if (h % 5 === 0) {
        ctx.fillStyle = colors.grassC;
        ctx.fillRect(x * TILE + 3 + (h % 7), y * TILE + 5, 2, 5);
        ctx.fillRect(x * TILE + 8, y * TILE + 2 + (h % 4), 5, 2);
      }
    }
  }
}

function drawPaths() {
  for (const key of pathTiles) {
    const [x, y] = key.split(',').map(Number);
    drawTile(x, y, colors.path);
    ctx.fillStyle = colors.pathDark;
    ctx.fillRect(x * TILE, y * TILE + 14, TILE, 2);
  }
}

function drawTreeTile(x, y) {
  const px = x * TILE;
  const py = y * TILE;
  ctx.fillStyle = colors.trunk;
  ctx.fillRect(px + 6, py + 9, 4, 7);
  ctx.fillStyle = colors.treeDark;
  ctx.fillRect(px + 2, py + 2, 12, 9);
  ctx.fillStyle = colors.tree;
  ctx.fillRect(px + 3, py + 1, 10, 9);
  ctx.fillStyle = colors.treeHi;
  ctx.fillRect(px + 5, py + 3, 4, 2);
}

function drawBuilding(rect) {
  const px = rect.x * TILE;
  const py = rect.y * TILE;
  const w = rect.w * TILE;
  const h = rect.h * TILE;
  ctx.fillStyle = colors.black;
  ctx.fillRect(px - 1, py - 1, w + 2, h + 2);
  ctx.fillStyle = colors.roof;
  ctx.fillRect(px, py, w, Math.max(10, h * 0.4));
  ctx.fillStyle = colors.wall;
  ctx.fillRect(px, py + Math.max(10, h * 0.4), w, h - Math.max(10, h * 0.4));
  ctx.fillStyle = colors.window;
  for (let wx = px + 5; wx < px + w - 5; wx += 14) {
    ctx.fillRect(wx, py + h - 11, 6, 5);
  }
}

function drawSign(item) {
  const px = item.x * TILE;
  const py = item.y * TILE;
  ctx.fillStyle = colors.trunk;
  ctx.fillRect(px + 7, py + 7, 2, 8);
  ctx.fillStyle = colors.black;
  ctx.fillRect(px + 2, py + 2, 12, 7);
  ctx.fillStyle = item.kind === 'terminal' ? colors.green : colors.yellow;
  ctx.fillRect(px + 3, py + 3, 10, 5);
}

function drawCreature(item, index) {
  const px = item.x * TILE;
  const py = item.y * TILE;
  ctx.fillStyle = colors.black;
  ctx.fillRect(px + 3, py + 5, 10, 9);
  ctx.fillStyle = index % 2 ? '#f27a54' : '#75d7ff';
  ctx.fillRect(px + 4, py + 4, 8, 8);
  ctx.fillStyle = colors.black;
  ctx.fillRect(px + 5, py + 7, 2, 2);
  ctx.fillRect(px + 9, py + 7, 2, 2);
  ctx.fillRect(px + 2, py + 3, 3, 3);
  ctx.fillRect(px + 11, py + 3, 3, 3);
}

function drawObjects() {
  solidRects.forEach(rect => {
    if (rect.w <= 1 || rect.h <= 1 || rect.w === COLS) return;
    if (rect.w >= 4 && rect.h >= 2) {
      drawBuilding(rect);
      return;
    }
    for (let y = rect.y; y < rect.y + rect.h; y += 1) {
      for (let x = rect.x; x < rect.x + rect.w; x += 1) drawTreeTile(x, y);
    }
  });

  interactables.forEach((item, index) => {
    if (item.kind === 'creature') drawCreature(item, index);
    else drawSign(item);

    if (!state.discovered.has(item.label)) {
      ctx.fillStyle = colors.yellow;
      ctx.fillRect(item.x * TILE + 7, item.y * TILE - 5, 2, 2);
    }
  });
}

function drawPlayer() {
  const x = Math.round(player.px);
  const y = Math.round(player.py);
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.fillRect(x + 3, y + 13, 10, 2);

  if (avatarReady) {
    ctx.save();
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = colors.black;
    ctx.fillRect(x + 1, y, 14, 15);
    ctx.drawImage(avatar, x + 2, y + 1, 12, 12);
    ctx.restore();
  } else {
    ctx.fillStyle = colors.black;
    ctx.fillRect(x + 2, y + 1, 12, 14);
    ctx.fillStyle = '#39c7ff';
    ctx.fillRect(x + 3, y + 2, 10, 9);
    ctx.fillStyle = '#ffd6bd';
    ctx.fillRect(x + 5, y + 6, 6, 5);
  }

  ctx.fillStyle = colors.yellow;
  if (player.dir === 'down') ctx.fillRect(x + 7, y + 13, 2, 2);
  if (player.dir === 'up') ctx.fillRect(x + 7, y - 1, 2, 2);
  if (player.dir === 'left') ctx.fillRect(x, y + 7, 2, 2);
  if (player.dir === 'right') ctx.fillRect(x + 14, y + 7, 2, 2);
}

function drawHud() {
  ctx.fillStyle = 'rgba(3, 5, 3, 0.82)';
  ctx.fillRect(4, 4, 138, 15);
  ctx.fillStyle = colors.green;
  ctx.font = '8px "Press Start 2P", monospace';
  ctx.fillText(`PROOF ${state.discovered.size}/6`, 9, 15);

  if (state.mode === 'playing' && !state.activeDialogue) {
    ctx.fillStyle = 'rgba(3, 5, 3, 0.72)';
    ctx.fillRect(234, 4, 120, 15);
    ctx.fillStyle = colors.yellow;
    ctx.fillText('SPACE: READ', 240, 15);
  }
}

function cameraPosition() {
  const maxX = (COLS * TILE) - canvas.width;
  const maxY = (ROWS * TILE) - canvas.height;
  return {
    x: Math.max(0, Math.min(maxX, player.px + 8 - (canvas.width / 2))),
    y: Math.max(0, Math.min(maxY, player.py + 8 - (canvas.height / 2))),
  };
}

function draw() {
  const camera = cameraPosition();
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.save();
  ctx.translate(-Math.round(camera.x), -Math.round(camera.y));
  drawGrass();
  drawPaths();
  drawObjects();
  drawPlayer();
  ctx.restore();
  drawHud();
}

const directionVectors = {
  up: [0, -1],
  down: [0, 1],
  left: [-1, 0],
  right: [1, 0],
};

function directionFromCode(code) {
  if (code === 'ArrowUp' || code === 'KeyW') return 'up';
  if (code === 'ArrowDown' || code === 'KeyS') return 'down';
  if (code === 'ArrowLeft' || code === 'KeyA') return 'left';
  if (code === 'ArrowRight' || code === 'KeyD') return 'right';
  return null;
}

function tryMove(dir, now = performance.now()) {
  if (state.mode !== 'playing' || state.activeDialogue || player.moving) return;
  player.dir = dir;
  const [dx, dy] = directionVectors[dir];
  const nx = player.x + dx;
  const ny = player.y + dy;
  if (isSolid(nx, ny)) return;

  player.moving = {
    fromX: player.px,
    fromY: player.py,
    toX: nx * TILE,
    toY: ny * TILE,
    start: now,
    duration: 105,
    x: nx,
    y: ny,
  };
}

function updatePlayer(now) {
  if (player.moving) {
    const move = player.moving;
    const t = Math.min(1, (now - move.start) / move.duration);
    player.px = move.fromX + ((move.toX - move.fromX) * t);
    player.py = move.fromY + ((move.toY - move.fromY) * t);
    if (t >= 1) {
      player.x = move.x;
      player.y = move.y;
      player.px = move.toX;
      player.py = move.toY;
      player.moving = null;
    }
    return;
  }

  const dir = ['up', 'down', 'left', 'right'].find(item => state.keys.has(item));
  if (dir) tryMove(dir, now);
}

function adjacentObject() {
  const [dx, dy] = directionVectors[player.dir];
  const direct = objectTiles.get(keyFor(player.x + dx, player.y + dy));
  if (direct) return direct;

  return interactables.find(item => (
    Math.abs(item.x - player.x) + Math.abs(item.y - player.y) === 1
  ));
}

function showDialogue(text) {
  state.activeDialogue = text;
  dialogueBox.textContent = text;
  dialogueBox.hidden = false;
}

function closeDialogue() {
  state.activeDialogue = null;
  dialogueBox.hidden = true;
  dialogueBox.textContent = '';
}

function interact() {
  if (state.mode !== 'playing') return;
  if (state.activeDialogue) {
    closeDialogue();
    return;
  }

  const item = adjacentObject();
  if (!item) {
    showDialogue('Nothing here. Follow the tan path and look for a yellow spark.');
    return;
  }

  state.discovered.add(item.label);
  showDialogue(item.text);
}

function frame(now) {
  updatePlayer(now);
  draw();
  requestAnimationFrame(frame);
}

function startGame() {
  if (state.mode === 'playing') return;
  state.mode = 'playing';
  startOverlay.hidden = true;
  showDialogue('Welcome to the build world. Find six sparks, then enter sarthi.fly when ready.');
  canvas.focus({ preventScroll: true });
}

let redirectTimer;
let countdownTimer;
let redirectCancelled = false;
let remainingSeconds = 10;

function updateRedirectText() {
  if (redirectCancelled) {
    statusText.textContent = 'Redirect paused. Enter sarthi.fly when ready.';
    return;
  }
  statusText.textContent = `Redirecting in ${remainingSeconds} seconds. Interact to keep playing.`;
}

function cancelRedirect() {
  if (redirectCancelled) return;
  redirectCancelled = true;
  clearTimeout(redirectTimer);
  clearInterval(countdownTimer);
  updateRedirectText();
}

function startRedirectTimer() {
  updateRedirectText();
  countdownTimer = setInterval(() => {
    remainingSeconds = Math.max(0, remainingSeconds - 1);
    updateRedirectText();
  }, 1000);
  redirectTimer = setTimeout(() => {
    window.location.assign(REDIRECT_URL);
  }, 10000);
}

function isActionCode(code) {
  return code === 'Space' || code === 'KeyE' || code === 'Enter';
}

window.addEventListener('keydown', event => {
  cancelRedirect();

  const dir = directionFromCode(event.code);
  const targetIsControl = ['BUTTON', 'A'].includes(event.target?.tagName);

  if (state.mode === 'title' && (event.code === 'Enter' || event.code === 'Space')) {
    if (!targetIsControl) {
      event.preventDefault();
      startGame();
    }
    return;
  }

  if (state.mode !== 'playing') return;

  if (dir) {
    event.preventDefault();
    state.keys.add(dir);
    tryMove(dir);
    return;
  }

  if (isActionCode(event.code) && !targetIsControl) {
    event.preventDefault();
    interact();
  }
});

window.addEventListener('keyup', event => {
  const dir = directionFromCode(event.code);
  if (dir) state.keys.delete(dir);
});

window.addEventListener('pointerdown', cancelRedirect, { once: true });

startButton.addEventListener('click', startGame);
keepPlayingButton.addEventListener('click', cancelRedirect);

document.querySelectorAll('[data-move]').forEach(button => {
  const dir = button.dataset.move;
  const hold = event => {
    event.preventDefault();
    button.classList.add('is-held');
    state.keys.add(dir);
    tryMove(dir);
    button.setPointerCapture?.(event.pointerId);
  };
  const release = () => {
    button.classList.remove('is-held');
    state.keys.delete(dir);
  };
  button.addEventListener('pointerdown', hold);
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
});

document.querySelector('[data-action]').addEventListener('click', interact);
document.querySelector('.computer').addEventListener('contextmenu', event => event.preventDefault());

startRedirectTimer();
draw();
requestAnimationFrame(frame);
