type Vec = [number, number];

export type DogState = {
  x: number;
  y: number;
  dir: number;
  phase: number;
  run: number;
  sit: number;
  hop: number;
  wag: number;
  time: number;
};

export type DogTint = { body: string; far: string; rim: string; rimAlpha: number; shadowAlpha: number };

const TAU = Math.PI * 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const mixV = (a: Vec, b: Vec, t: number): Vec => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
const add = (a: Vec, b: Vec): Vec => [a[0] + b[0], a[1] + b[1]];
const turn = (v: Vec, a: number): Vec => [v[0] * Math.cos(a) - v[1] * Math.sin(a), v[0] * Math.sin(a) + v[1] * Math.cos(a)];
const frac = (n: number) => n - Math.floor(n);

function joint(from: Vec, to: Vec, upper: number, lower: number, bend: number): Vec {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const reach = Math.min(Math.hypot(dx, dy), (upper + lower) * 0.995);
  const base = Math.atan2(dy, dx);
  const cos = (upper * upper + reach * reach - lower * lower) / (2 * upper * reach);
  const angle = base + bend * Math.acos(Math.max(-1, Math.min(1, cos)));
  return [from[0] + Math.cos(angle) * upper, from[1] + Math.sin(angle) * upper];
}

function step(phase: number, center: number, reach: number, lift: number, stance: number) {
  const u = frac(phase);
  if (u < stance) return { foot: [center + reach * (0.5 - u / stance), 0] as Vec, swing: 0 };
  const k = (u - stance) / (1 - stance);
  const ease = k * k * (3 - 2 * k);
  return { foot: [center + reach * (ease - 0.5), lift * Math.sin(Math.PI * k)] as Vec, swing: Math.sin(Math.PI * k) };
}

/** Scene units covered by one full step cycle, in shoulder heights. */
export const stride = (run: number) => mix(0.55, 0.98, run) / mix(0.52, 0.32, run);

/** Draws the dog facing right, feet at the origin, one unit = `size` pixels, y up. */
function silhouette(ctx: CanvasRenderingContext2D, dog: DogState, size: number, tint: DogTint) {
  const { phase: p, run, sit, time } = dog;
  const stand = 1 - sit;
  const breath = Math.sin(time * 2.2) * 0.008;

  const limb = (a: Vec, b: Vec, ra: number, rb: number) => {
    const ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
    ctx.beginPath();
    ctx.arc(a[0] * size, -a[1] * size, ra * size, -ang + Math.PI / 2, -ang - Math.PI / 2);
    ctx.arc(b[0] * size, -b[1] * size, rb * size, -ang - Math.PI / 2, -ang + Math.PI / 2);
    ctx.closePath();
    ctx.fill();
  };

  const bounce = mix(Math.abs(Math.sin(p * TAU)) * 0.025, 0.05 * Math.cos((p - 0.44) * 2 * TAU), run) * stand;
  const pitch = 0.11 * Math.sin((p - 0.05) * TAU) * run * stand;
  const hip = mixV([-0.44, 0.86 + bounce - pitch * 0.5], [-0.25, 0.27], sit);
  const chest = mixV([0.36, 0.84 + bounce + pitch * 0.5], [0.12, 0.64 + breath], sit);

  const stance = mix(0.52, 0.32, run);
  const reach = mix(0.55, 0.98, run);
  const lift = mix(0.17, 0.3, run);
  const offsets = run > 0.5 ? [0, 0.09, 0.5, 0.6] : [0, 0.5, 0.5, 0];
  const sitting: Vec[] = [[0.0, 0], [0.06, 0], [0.19, 0], [0.25, 0]];

  const leg = (i: number) => {
    const hind = i < 2;
    const s = step(p - offsets[i], hind ? -0.44 : 0.4, reach, lift, stance);
    const foot = mixV(s.foot, sitting[i], sit);
    const swing = s.swing * stand;
    if (hind) {
      const hock = add(foot, mixV(turn([-0.09, 0.25], -swing * 0.9), [-0.25, 0.05], sit));
      const top = add(hip, [0.03, -0.02]);
      const knee = joint(top, hock, 0.37, 0.38, 1);
      limb(top, knee, 0.16, 0.095);
      limb(knee, hock, 0.085, 0.045);
      limb(hock, foot, 0.042, 0.036);
    } else {
      const wrist = add(foot, turn([-0.01, 0.17], swing * 0.9));
      const top = add(chest, [0.02, -0.06]);
      const elbow = joint(top, wrist, 0.32, 0.36, -1);
      limb(top, elbow, 0.12, 0.07);
      limb(elbow, wrist, 0.062, 0.042);
      limb(wrist, foot, 0.04, 0.034);
    }
    limb(add(foot, [-0.01, 0.03]), add(foot, [0.07, 0.022]), 0.034, 0.026);
  };

  ctx.fillStyle = tint.far;
  leg(0);
  leg(2);

  ctx.fillStyle = tint.body;
  const wag = Math.sin(time * 11) * 0.22 * dog.wag + Math.sin(time * 2) * 0.05;
  let joint0 = add(hip, mixV([-0.13, 0.1], [-0.16, -0.1], sit));
  let heading = mix(mix(2.35, 2.75, run), 2.5, sit) + wag;
  const curl = mix(mix(-0.62, -0.2, run), -0.42, sit);
  for (let i = 0; i < 5; i++) {
    const next = add(joint0, [Math.cos(heading) * 0.105, Math.sin(heading) * 0.105]);
    limb(joint0, next, 0.052 - i * 0.005, 0.047 - i * 0.005);
    joint0 = next;
    heading += curl;
  }

  const rump = add(hip, [0, 0.03]);
  const loin = add(mixV(hip, chest, 0.5), mixV([0, 0.035], [-0.05, 0.03], sit));
  limb(rump, loin, mix(0.18, 0.22, sit), 0.15);
  limb(loin, add(chest, [-0.03, 0]), 0.15, 0.215);
  leg(1);
  leg(3);

  const nod = mix(0.02 * Math.sin(p * TAU * 2), 0.07 * Math.sin((p - 0.1) * TAU), run) * stand;
  const head = add(chest, mixV(mixV([0.36, 0.34 + nod], [0.45, 0.2 + nod], run), [0.15, 0.35 + breath], sit));
  const aim = mix(mix(-0.2, -0.08, run), -0.12 + Math.sin(time * 0.7) * 0.05, sit);
  limb(add(chest, [0.03, 0.06]), head, 0.17, 0.105);
  limb(head, add(head, turn([0.03, 0.01], aim)), 0.13, 0.115);
  limb(add(head, turn([0.06, -0.015], aim)), add(head, turn([0.235, -0.03], aim)), 0.08, 0.046);

  const ear = (shift: number) => {
    const back = mix(0.1, 0.75, run * stand);
    const root = add(head, turn([-0.035 + shift, 0.08], aim));
    const tip = add(root, turn([-0.005, 0.18], back));
    ctx.beginPath();
    ctx.moveTo((root[0] - 0.06) * size, -root[1] * size);
    ctx.lineTo(tip[0] * size, -tip[1] * size);
    ctx.lineTo((root[0] + 0.055) * size, -(root[1] + 0.01) * size);
    ctx.fill();
  };
  ear(0.055);
  ear(-0.02);
}

const scratch: HTMLCanvasElement[] = [];
function layer(i: number, px: number) {
  const canvas = (scratch[i] ??= document.createElement("canvas"));
  if (canvas.width !== px) {
    canvas.width = px;
    canvas.height = px;
  }
  const ctx = canvas.getContext("2d")!;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.globalCompositeOperation = "source-over";
  ctx.clearRect(0, 0, px, px);
  return { canvas, ctx };
}

/** `size` is the height at the shoulder in scene units, `res` the device pixels per scene unit. */
export function drawDog(ctx: CanvasRenderingContext2D, dog: DogState, size: number, res: number, tint: DogTint) {
  const px = Math.ceil((size * 3.4 * res) / 32) * 32;
  const baseline = px * 0.78;
  const { canvas, ctx: body } = layer(0, px);
  const facing = (dog.dir < 0 ? -1 : 1) * Math.max(0.45, Math.abs(dog.dir));
  body.setTransform(facing * res, 0, 0, res, px / 2, baseline);
  silhouette(body, dog, size, tint);

  const edge = layer(1, px);
  edge.ctx.drawImage(canvas, 0, 0);
  edge.ctx.globalCompositeOperation = "source-in";
  edge.ctx.fillStyle = tint.rim;
  edge.ctx.fillRect(0, 0, px, px);
  edge.ctx.globalCompositeOperation = "destination-out";
  const offset = Math.max(1, size * 0.024 * res);
  edge.ctx.drawImage(canvas, offset, offset);

  const span = px / res;
  const rise = baseline / res;
  const lift = Math.sin(Math.min(1, Math.max(0, dog.hop)) * Math.PI) * size * 0.55;

  ctx.save();
  ctx.translate(dog.x, dog.y);
  ctx.globalAlpha = tint.shadowAlpha;
  ctx.transform(1, 0, -0.95, -0.24, lift * 0.5, lift * 0.12);
  ctx.drawImage(canvas, -span / 2, -rise, span, span);
  ctx.restore();

  ctx.save();
  ctx.translate(dog.x, dog.y - lift);
  ctx.drawImage(canvas, -span / 2, -rise, span, span);
  ctx.globalAlpha = tint.rimAlpha;
  ctx.drawImage(edge.canvas, -span / 2, -rise, span, span);
  ctx.restore();
}
