type Pt = [number, number];
const PITCH = 0.125; // distance between hatch passes, measured along the sheet edge (sheet = 1 x 1)

/** One continuous pen path that hatches the unit square at 45 degrees, as a draughtsman would. */
function hatchPath() {
  const pts: Pt[] = [];
  let flip = false;
  for (let c = PITCH / 2; c < 2; c += PITCH) {
    const a: Pt = c <= 1 ? [c, 0] : [1, c - 1];
    const b: Pt = c <= 1 ? [0, c] : [c - 1, 1];
    pts.push(...(flip ? [b, a] : [a, b]));
    flip = !flip;
  }
  const at = [0];
  for (let i = 1; i < pts.length; i++) {
    at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  }
  return { pts, at };
}
const { pts, at } = hatchPath();
export const PATH_LENGTH = at[at.length - 1];

export function penAt(len: number): Pt {
  let i = 1;
  while (i < at.length - 1 && at[i] < len) i++;
  const t = Math.min(1, Math.max(0, (len - at[i - 1]) / (at[i] - at[i - 1] || 1)));
  return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * t, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * t];
}

/** Lays paper along the pen's path so far, with the ink on top. Pass no ink for a blank sheet. */
export function plot(canvas: HTMLCanvasElement, len: number, width: number, ink: HTMLImageElement | null) {
  const ctx = canvas.getContext("2d")!;
  const res = Math.round(canvas.offsetWidth * Math.min(2, window.devicePixelRatio || 1));
  if (canvas.width !== res) canvas.width = canvas.height = res;
  ctx.clearRect(0, 0, res, res);
  if (len <= 0) return;
  ctx.globalCompositeOperation = "source-over";
  ctx.strokeStyle = "#fff";
  ctx.lineJoin = ctx.lineCap = "round";
  ctx.lineWidth = (PITCH / Math.SQRT2) * width * res;
  ctx.beginPath();
  pts.forEach((p, i) => {
    if (at[i] <= len) ctx.lineTo(p[0] * res, p[1] * res);
  });
  const [x, y] = penAt(len);
  ctx.lineTo(x * res, y * res);
  ctx.stroke();
  if (!ink) return;
  ctx.globalCompositeOperation = "source-atop";
  ctx.drawImage(ink, 0, 0, res, res);
}
