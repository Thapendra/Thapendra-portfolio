// Coordinates are in cubie widths. Positive Z faces the camera, positive Y is down.
type Point = [number, number, number];
type Axis = 0 | 1 | 2;
type Move = [axis: Axis, layer: number, direction: number];
type Panel = { right: Point; down: Point; normal: Point; tile: HTMLCanvasElement };
type Piece = { center: Point; faces: Panel[] };

const dot = (a: Point, b: Point) => a[0]*b[0] + a[1]*b[1] + a[2]*b[2];

function rotate(p: Point, axis: Axis, angle: number): Point {
  const a = (axis + 1) % 3, b = (axis + 2) % 3;
  const result: Point = [...p];
  const c = Math.cos(angle), s = Math.sin(angle);
  result[a] = p[a] * c - p[b] * s;
  result[b] = p[b] * c + p[a] * s;
  return result;
}

function turn(piece: Piece, axis: Axis, angle: number): Piece {
  return {
    center: rotate(piece.center, axis, angle),
    faces: piece.faces.map(f => ({
      tile: f.tile, normal: rotate(f.normal, axis, angle),
      right: rotate(f.right, axis, angle), down: rotate(f.down, axis, angle),
    })),
  };
}

// Paint the circuitry once. Each trace meets its neighbour at a tile midpoint.
function paintPanel(color?: string, u = 0, v = 0) {
  const tile = document.createElement("canvas");
  tile.width = tile.height = 160;
  const ctx = tile.getContext("2d")!;
  ctx.translate(80, 80);
  const plate = (size: number, radius: number, top: string, bottom: string) => {
    const surface = ctx.createLinearGradient(-50, -70, 40, 75);
    surface.addColorStop(0, top);
    surface.addColorStop(1, bottom);
    ctx.fillStyle = surface;
    ctx.beginPath();
    ctx.roundRect(-size, -size, 2 * size, 2 * size, radius);
    ctx.fill();
  };
  plate(79, 21, "#fffdf2", "#afa99e");
  plate(75, 18, "#ebe7da", "#f8f5ee");
  plate(65, 15, "#09090b", "#62605b");
  plate(62, 14, "#37383a", "#1b1b1e");
  if (!color) return tile;

  ctx.strokeStyle = "#eeebdf";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  for (const d of [-1, 1]) {
    if (u !== d) { ctx.moveTo(0, 0); ctx.lineTo(80 * d, 0); }
    if (v !== d) { ctx.moveTo(0, 0); ctx.lineTo(0, 80 * d); }
  }
  ctx.stroke();
  ctx.shadowColor = color;
  ctx.shadowBlur = 22;
  ctx.fillStyle = color;
  ctx.beginPath();
  if (u || v) ctx.arc(0, 0, u && v ? 14 : 10, 0, Math.PI * 2);
  else ctx.roundRect(-24, -24, 48, 48, 10);
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.fillStyle = "#fff9";
  ctx.beginPath();
  ctx.arc(-3, -4, 4, 0, Math.PI * 2);
  ctx.fill();
  return tile;
}

function buildPieces() {
  const pieces: Piece[] = [];
  const inner = paintPanel();
  const axes: Point[] = [[1,0,0], [0,1,0], [0,0,1]];
  const lights = ["#bda2ff", "#ffb970", "#ffcb49", "#ceff36", "#78f6ef", "#ff8581"];
  for (const x of [-1, 0, 1]) for (const y of [-1, 0, 1]) for (const z of [-1, 0, 1]) {
    if (!x && !y && !z) continue;
    const center: Point = [x, y, z];
    const faces: Panel[] = [];
    for (const [i, color] of lights.entries()) {
      const axis = Math.floor(i / 2);
      const normal: Point = [0, 0, 0];
      normal[axis] = i % 2 ? -1 : 1;
      const right = axes[(axis + 1) % 3], down = axes[(axis + 2) % 3];
      const tile = dot(normal, center) === 1 ? paintPanel(color, dot(right, center), dot(down, center)) : inner;
      faces.push({ normal, right, down, tile });
    }
    pieces.push({ center, faces });
  }
  return pieces;
}

const quarter = Math.PI / 2;
const scramble: Move[] = [[1,-1,1], [0,1,-1], [2,1,1], [1,1,-1], [0,1,1], [1,-1,-1]];
const solve: Move[] = [...scramble].reverse().map(([axis, layer, dir]) => [axis, layer, -dir]);
const moves = [...solve, ...scramble];
const durations = [480, 360, 500, 310, 430, 600, 360, 300, 450, 340, 360, 470];
const belongs = (p: Piece, [axis, layer]: Move) => Math.round(p.center[axis]) === layer;
const apply = (pieces: Piece[], move: Move) =>
  pieces.map(p => belongs(p, move) ? turn(p, move[0], move[2] * quarter) : p);

export function createPuzzle(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d")!;
  const solved = buildPieces();
  let pieces = scramble.reduce(apply, solved);
  const steps: { move: Move; start: number; duration: number; pieces: Piece[] }[] = [];
  let cycle = 0;
  for (const [i, move] of moves.entries()) {
    const duration = durations[i];
    steps.push({ move, start: cycle, duration, pieces });
    pieces = apply(pieces, move);
    cycle += duration + (i === solve.length - 1 ? 1850 : i === moves.length - 1 ? 780 : 100);
  }

  steps.reverse();
  return function draw(ms: number, still = false) {
    const time = ms % cycle;
    const step = steps.find(s => s.start <= time)!;
    const [axis, layer, direction] = step.move;
    const t = Math.min(1, (time - step.start) / step.duration);
    // A small mechanical overshoot and catch at the end of each quarter turn.
    const ease = t*t*(3 - 2*t) - 0.12 * Math.sin(2*Math.PI*t);
    const angle = direction * quarter * ease;
    const seconds = still ? 0 : ms / 1000;
    const pitch = -0.52 + 0.06 * Math.sin(seconds * 2.1);
    const yaw = -0.76 + 0.13 * Math.sin(seconds * 1.35);
    const roll = 0.075 * Math.sin(seconds * 2.6) + (still ? 0 : 0.038 * direction * Math.sin(t * Math.PI));
    const camera = (p: Point) => rotate(rotate(rotate(p, 1, yaw), 0, pitch), 2, roll);
    const pieces = (still ? solved : step.pieces).map(piece => {
      const active = !still && belongs(piece, step.move);
      const p = active ? turn(piece, axis, angle) : piece;
      const pos = camera(p.center);
      // Paint the entire near slice last, including its exposed inner surfaces.
      const order = pos[2] + (active ? (axis === 1 ? -layer : layer) * 5 : 0);
      return { pos, order, faces: p.faces };
    }).sort((a, b) => a.order - b.order);

    const size = canvas.width;
    const scale = size / 5.75;
    ctx.resetTransform();
    ctx.clearRect(0, 0, size, size);
    for (const { pos, faces } of pieces) {
      for (const face of faces) {
        const n = camera(face.normal);
        if (n[2] < 0.001) continue;
        const r = camera(face.right), d = camera(face.down);
        const x = size / 2 + (pos[0] + n[0] * 0.5) * scale;
        const y = size / 2 + (pos[1] + n[1] * 0.5 + 0.065 * Math.sin(seconds * 2.4)) * scale;
        ctx.setTransform(r[0]*scale, r[1]*scale, d[0]*scale, d[1]*scale, x, y);
        ctx.fillStyle = "#292929";
        ctx.beginPath();
        ctx.roundRect(-0.5, -0.5, 1, 1, 0.08);
        ctx.fill();
        ctx.drawImage(face.tile, -0.5, -0.5, 1, 1);
        ctx.fillStyle = `rgba(12,9,18,${Math.max(0, 0.1 + 0.15*n[0] + 0.16*n[1])})`;
        ctx.fill();
      }
    }
  };
}
