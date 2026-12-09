const canvas = document.getElementById("grid");
const ctx = canvas.getContext("2d");

const ROWS = 20;
const COLS = 40;
const CELL = 25;

canvas.width = COLS * CELL;
canvas.height = ROWS * CELL;

const start = { r: 10, c: 5 };
const end = { r: 10, c: 34 };

const grid = [];
const visited = [];
const parent = [];
const path = [];
for (let r = 0; r < ROWS; r++) {
  grid.push(new Array(COLS).fill(0));
  visited.push(new Array(COLS).fill(false));
  parent.push(new Array(COLS).fill(null));
  path.push(new Array(COLS).fill(false));
}

function drawGrid() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (grid[r][c] === 1) {
        ctx.fillStyle = "#333";
        ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
      } else if (path[r][c]) {
        ctx.fillStyle = "gold";
        ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
      } else if (visited[r][c]) {
        ctx.fillStyle = "#9cf";
        ctx.fillRect(c * CELL, r * CELL, CELL, CELL);
      }
      ctx.strokeStyle = "#ccc";
      ctx.strokeRect(c * CELL, r * CELL, CELL, CELL);
    }
  }
  ctx.fillStyle = "green";
  ctx.fillRect(start.c * CELL, start.r * CELL, CELL, CELL);
  ctx.fillStyle = "red";
  ctx.fillRect(end.c * CELL, end.r * CELL, CELL, CELL);
}

canvas.addEventListener("click", (event) => {
  const c = Math.floor(event.offsetX / CELL);
  const r = Math.floor(event.offsetY / CELL);
  if (r === start.r && c === start.c) return;
  if (r === end.r && c === end.c) return;
  grid[r][c] = grid[r][c] === 1 ? 0 : 1;
  drawGrid();
});

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function clearPath() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      visited[r][c] = false;
      parent[r][c] = null;
      path[r][c] = false;
    }
  }
  drawGrid();
}

function clearWalls() {
  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      grid[r][c] = 0;
    }
  }
  clearPath();
}

async function drawPath() {
  let current = parent[end.r][end.c];
  while (current !== null && !(current.r === start.r && current.c === start.c)) {
    path[current.r][current.c] = true;
    drawGrid();
    await sleep(30);
    current = parent[current.r][current.c];
  }
}

async function runBFS() {
  const queue = [start];
  visited[start.r][start.c] = true;
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  while (queue.length > 0) {
    const current = queue.shift();

    if (current.r === end.r && current.c === end.c) {
      await drawPath();
      return;
    }

    for (const [dr, dc] of directions) {
      const nr = current.r + dr;
      const nc = current.c + dc;

      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      if (grid[nr][nc] === 1 || visited[nr][nc]) continue;

      visited[nr][nc] = true;
      parent[nr][nc] = current;
      queue.push({ r: nr, c: nc });
    }

    drawGrid();
    await sleep(20);
  }
}

// When false, h = 0 and A* turns into Dijkstra
let useHeuristic = true;

// Manhattan distance: how many steps left if there were no walls
function heuristic(r, c) {
  if (!useHeuristic) return 0;
  return Math.abs(r - end.r) + Math.abs(c - end.c);
}

async function runAStar() {
  const g = [];
  for (let r = 0; r < ROWS; r++) {
    g.push(new Array(COLS).fill(Infinity));
  }
  g[start.r][start.c] = 0;

  const open = [start];
  const directions = [[-1, 0], [1, 0], [0, -1], [0, 1]];

  while (open.length > 0) {
    let best = 0;
    for (let i = 1; i < open.length; i++) {
      const a = open[i];
      const b = open[best];
      if (g[a.r][a.c] + heuristic(a.r, a.c) < g[b.r][b.c] + heuristic(b.r, b.c)) {
        best = i;
      }
    }
    const current = open.splice(best, 1)[0];
    visited[current.r][current.c] = true;

    if (current.r === end.r && current.c === end.c) {
      await drawPath();
      return;
    }

    for (const [dr, dc] of directions) {
      const nr = current.r + dr;
      const nc = current.c + dc;

      if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) continue;
      if (grid[nr][nc] === 1 || visited[nr][nc]) continue;

      const newG = g[current.r][current.c] + 1;
      if (newG < g[nr][nc]) {
        g[nr][nc] = newG;
        parent[nr][nc] = current;
        if (!open.some((cell) => cell.r === nr && cell.c === nc)) {
          open.push({ r: nr, c: nc });
        }
      }
    }

    drawGrid();
    await sleep(20);
  }
}

function runSelected() {
  clearPath();
  const choice = document.getElementById("algoSelect").value;
  if (choice === "bfs") runBFS();
  if (choice === "astar") {
    useHeuristic = true;
    runAStar();
  }
  if (choice === "dijkstra") {
    useHeuristic = false;
    runAStar();
  }
}

document.getElementById("runBtn").addEventListener("click", runSelected);
document.getElementById("clearPathBtn").addEventListener("click", clearPath);
document.getElementById("clearWallsBtn").addEventListener("click", clearWalls);

drawGrid();