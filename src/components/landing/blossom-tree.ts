/**
 * A pixel-art blossom tree, one of Bangalore's pink trumpet trees in bloom,
 * that grows when the Bangalore chip is clicked (Rahul, 12 November 2026,
 * trying it out). On the home page it grows beside his name
 * (`NameBlossom`); anywhere else the chip appears, it grows in the page's
 * bottom-left corner (`growBlossomTree`).
 *
 * Inspired by FeralUI's Pixel Play (feralui.dev/pixel-play). Its trees are
 * sprites drawn by hand, and its terms keep demos that are not published as
 * packages from being copied, so none of its art or code is used here. This
 * tree is built in code from a fixed seed, so it is the same tree every time
 * and it is Rahul's own. What it takes from Pixel Play is the idea of what
 * gives a tree life.
 *
 * The skeleton grows the way a real tree does: a short trunk with a root
 * flare; three scaffold limbs that leave it at different heights; side
 * shoots on alternate sides along each limb; forks at the ends; every
 * branch one continuous line, thinning as it goes and curving up at the tip.
 * The blossom is many small clumps at the branch ends, lit from the top
 * left, over a darker layer behind, and thinner in the lower middle of the
 * crown, so the limbs show through it.
 *
 * The motion: a breeze that travels across the crown, so one side moves a
 * beat before the other, and gusts that come and go; a rustle, clumps
 * jumping a pixel and back; a shake on a click that rings down like a
 * spring and sheds a burst of petals, which drift with the wind and settle
 * at its foot. It grows from the root out along every branch, then opens
 * its blossom clump by clump, and when its time is up it sinks and fades.
 * It steps at 12 frames a second and every move is a whole pixel, like
 * hand-keyed pixel animation.
 *
 * The canvas is drawn at one pixel per tree pixel and scaled up by CSS with
 * `image-rendering: pixelated`, so the pixels stay crisp at any size.
 */

/** The event the Bangalore chip sends to ask for a tree. A page with a
 *  place for one (NameBlossom) cancels it; if none does, the chip grows the
 *  tree in the corner. */
export const BLOSSOM_EVENT = "blossom:grow";

/** Sent on window once a tree has sunk away, wherever it grew. The chip
 *  waits for it before hover may grow another (19 November 2026). */
export const BLOSSOM_GONE_EVENT = "blossom:gone";

/** The drawing's grid, in tree pixels. */
export const TREE_W = 64;
export const TREE_H = 54;
const GROUND = TREE_H - 3;
const FPS = 12;
const GROW_MS = 2000;
const LIFE_MS = 12000;
const SINK_MS = 800;
const MAX_FALLING = 60;
const MAX_LANDED = 50;
/** The breeze blows toward the left, as the chip's petals drift. */
const WIND = -1;

const BARK = ["#2f1d19", "#4a2f26", "#654034", "#80574a"];
/** From the deepest shade to the near-white tip of a petal. */
const BLOOM = ["#b56b8b", "#cf87a5", "#e3a3bd", "#efbfd0", "#f7d6e2", "#fce8ef", "#fff6f9"];
const GROUND_TINT = ["#efc9d6", "#e3b0c3"];

type Px = { x: number; y: number; c: string; /** 0 at a clump's centre, 1 at its edge. */ d: number };

type Group = {
  kind: "ground" | "wood" | "clump";
  px: Px[];
  cx: number;
  cy: number;
  /** 0 at the ground, 1 at the crown: how far the wind moves it. */
  lift: number;
  /** When it appears while the tree grows, 0 to 1. */
  at: number;
  /** A clump's rustle: its current jump, and frames left on it. */
  jx: number;
  jy: number;
  hold: number;
};

type Petal = { x: number; y: number; vx: number; vy: number; ph: number; c: string };

/** A small seeded random (mulberry32), so the tree is the same every time. */
function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, v));

function group(kind: Group["kind"], px: Px[], at: number): Group {
  const cx = px.reduce((s, p) => s + p.x, 0) / Math.max(1, px.length);
  const cy = px.reduce((s, p) => s + p.y, 0) / Math.max(1, px.length);
  return { kind, px, cx, cy, lift: 0, at, jx: 0, jy: 0, hold: 0 };
}

/** Builds the tree once, in drawing order: ground, wood, back blossom, front
 *  blossom. */
function buildTree() {
  const rand = seeded(5110);
  const groups: Group[] = [];
  const taken = new Set<string>();

  // A pink shadow of fallen petals under it.
  const shadow: Px[] = [];
  for (let x = 14; x <= 50; x += 1) {
    const t = Math.abs(x - 32) / 18;
    if (t < 0.95 && rand() > t * 0.6) shadow.push({ x, y: GROUND + 1, c: GROUND_TINT[t < 0.5 ? 1 : 0], d: 0 });
    if (t < 0.6 && rand() > 0.4) shadow.push({ x, y: GROUND + 2, c: GROUND_TINT[0], d: 0 });
  }
  groups.push(group("ground", shadow, 0));

  // Wood is stamped as discs along each branch's path, lit from the left, so
  // every branch is one connected line that thins as it goes.
  const wood: { g: Group; dist: number }[] = [];
  const stamp = (cx: number, cy: number, w: number, dist: number) => {
    const r = Math.max(0.5, w / 2);
    const px: Px[] = [];
    for (let y = Math.floor(cy - r); y <= Math.ceil(cy + r); y += 1) {
      for (let x = Math.floor(cx - r); x <= Math.ceil(cx + r); x += 1) {
        const dx = x - cx;
        const dy = y - cy;
        if (dx * dx + dy * dy > r * r + 0.3) continue;
        const key = `${x},${y}`;
        if (taken.has(key) || y > GROUND) continue;
        taken.add(key);
        const light = -dx * 0.8 - dy * 0.3;
        const c = r < 1.1 ? BARK[1] : light > r * 0.45 ? BARK[3] : light < -r * 0.4 ? BARK[0] : BARK[2];
        px.push({ x, y, c, d: 0 });
      }
    }
    if (px.length) wood.push({ g: group("wood", px, 0), dist });
  };

  const tips: { x: number; y: number }[] = [];
  const STEP = 0.6;
  const walk = (
    x: number,
    y: number,
    angle: number,
    length: number,
    w0: number,
    w1: number,
    depth: number,
    dist0: number,
    side: number,
  ) => {
    let bx = x;
    let by = y;
    let a = angle;
    const steps = Math.max(2, Math.ceil(length / STEP));
    const shoots = depth > 0 ? [Math.round(steps * 0.42), Math.round(steps * 0.7)] : [];
    for (let s = 1; s <= steps; s += 1) {
      const f = s / steps;
      // A little wander, and a lean back toward the light near the tip.
      a += (Math.PI / 2 - a) * 0.014 * f + (rand() - 0.5) * 0.06;
      a = clamp(a, Math.PI * 0.1, Math.PI * 0.9);
      bx += Math.cos(a) * STEP;
      by -= Math.sin(a) * STEP;
      const w = w0 + (w1 - w0) * f;
      stamp(bx, by, w, dist0 + f * length);
      const shoot = shoots.indexOf(s);
      if (shoot >= 0) {
        // Side shoots on alternate sides, outward and up.
        const dir = shoot === 0 ? side : -side;
        walk(bx, by, a + dir * (0.6 + rand() * 0.3), length * (0.5 + rand() * 0.15), w * 0.65, 0.7, depth - 1, dist0 + f * length, dir);
      }
    }
    const end = dist0 + length;
    if (depth > 0) {
      walk(bx, by, a + 0.28 + rand() * 0.2, length * 0.6, w1, 0.7, depth - 1, end, 1);
      walk(bx, by, a - 0.28 - rand() * 0.2, length * 0.6, w1, 0.7, depth - 1, end, -1);
    } else {
      tips.push({ x: bx, y: by });
    }
  };

  // The trunk: a root flare, a slight lean, thinning to where it divides.
  const trunkHeight = 11;
  let tx = 32;
  let ty = GROUND;
  for (let s = 0; s <= trunkHeight / STEP; s += 1) {
    const f = (s * STEP) / trunkHeight;
    tx = 32 - f * 1.6 + Math.sin(f * 3) * 0.6;
    ty = GROUND - s * STEP;
    const flare = f < 0.12 ? (0.12 - f) * 28 : 0;
    stamp(tx, ty, 5.4 - f * 1.4 + flare, f * trunkHeight);
  }
  // Three scaffold limbs, leaving the trunk at different heights.
  walk(32 - 0.9, GROUND - 7, Math.PI / 2 + 0.78, 15, 3, 1.3, 2, 7, 1);
  walk(tx, ty, Math.PI / 2 - 0.62, 16, 3.4, 1.4, 2, trunkHeight, -1);
  walk(tx, ty, Math.PI / 2 + 0.12, 12, 2.6, 1.2, 2, trunkHeight, 1);

  // The wood grows from the root out: each piece appears as the growth
  // reaches its distance along the branches.
  const farthest = Math.max(...wood.map((w) => w.dist));
  for (const w of wood) w.g.at = 0.02 + 0.5 * (w.dist / farthest);

  // The crown's outline: a wide dome around the tips.
  const xs = tips.map((t) => t.x);
  const ys = tips.map((t) => t.y);
  const ecx = (Math.min(...xs) + Math.max(...xs)) / 2;
  const ecy = (Math.min(...ys) + Math.max(...ys)) / 2;
  const erx = (Math.max(...xs) - Math.min(...xs)) / 2 + 5;
  const ery = (Math.max(...ys) - Math.min(...ys)) / 2 + 6;
  const inside = (x: number, y: number) => ((x - ecx) / erx) ** 2 + ((y - ecy) / ery) ** 2 * (y > ecy ? 1.35 : 1) < 1;

  // Clumps: most at the branch tips, the rest filling the dome. The front
  // layer thins out in the lower middle, where the limbs should show.
  const clumps: { x: number; y: number; r: number; back: boolean }[] = [];
  for (let i = 0; i < 420 && clumps.length < 190; i += 1) {
    let x: number;
    let y: number;
    if (rand() < 0.6) {
      const tip = tips[Math.floor(rand() * tips.length)];
      x = tip.x + (rand() + rand() - 1) * 4.5;
      y = tip.y + (rand() + rand() - 1) * 3.5 - 0.5;
    } else {
      x = ecx + (rand() * 2 - 1) * erx;
      y = ecy + (rand() * 2 - 1) * ery;
    }
    if (!inside(x, y)) continue;
    const back = rand() < 0.3;
    const open = y > ecy + ery * 0.1 && Math.abs(x - ecx) < erx * 0.5;
    if (!back && open && rand() < 0.65) continue;
    clumps.push({ x, y, r: 1.1 + rand() * 1.5, back });
  }
  // Single pixels loose around the edge, so the outline is airy, not cut.
  for (let i = 0; i < 30; i += 1) {
    const a = -Math.PI * rand();
    const k = 0.95 + rand() * 0.15;
    clumps.push({ x: ecx + Math.cos(a) * erx * k, y: ecy + Math.sin(a) * ery * k, r: 0.5, back: false });
  }

  // The crown's cap (Rahul, 21 November 2026: the top looked empty). The
  // clumps above crowd the branch tips, and the highest tips end about six
  // pixels under the dome's top, so that band held only the loose edge
  // pixels. The cap fills it to a round top. It draws from its own seed, so
  // every clump above keeps its place and its colour.
  const capRand = seeded(5111);
  const domeTop = ecy - ery;
  const capFloor = Math.min(...ys) + 2;
  const cap: typeof clumps = [];
  for (let i = 0; i < 300 && cap.length < 36; i += 1) {
    const x = ecx + (capRand() * 2 - 1) * erx;
    const y = domeTop + 1 + capRand() * (capFloor - domeTop - 1);
    if (!inside(x, y)) continue;
    cap.push({ x, y, r: 1.2 + capRand() * 1.3, back: capRand() < 0.25 });
  }

  // The crown is lightest at the top. That light stops at 4.6 (same day):
  // above it, most pixels took the near-white tip of a petal, as bright as
  // the light theme's page, and the top read as empty even once it was full.
  const shadeOf = (x: number, y: number, dx: number, dy: number, back: boolean, rnd: () => number) => {
    const crownTop = ecy - ery;
    const global = Math.min(4.6, 5.2 - ((y - crownTop) / (ery * 2)) * 3.4) + ((ecx - x) / erx) * 0.5;
    const local = -dx * 0.8 - dy * 1.5;
    return clamp(Math.round(global + local + (rnd() - 0.5) * 0.9 - (back ? 2 : 0)), 0, BLOOM.length - 1);
  };

  const clumpGroup = (c: (typeof clumps)[number], rnd: () => number = rand) => {
    const px: Px[] = [];
    const rx = c.r * 1.25;
    const ry = c.r;
    for (let y = Math.floor(c.y - ry); y <= Math.ceil(c.y + ry); y += 1) {
      for (let x = Math.floor(c.x - rx); x <= Math.ceil(c.x + rx); x += 1) {
        const dx = (x - c.x) / Math.max(rx, 0.6);
        const dy = (y - c.y) / Math.max(ry, 0.6);
        const d = Math.hypot(dx, dy);
        if (d > 1.05 || (d > 0.7 && rnd() < 0.3) || y > GROUND - 6) continue;
        // A darker rim on the lower right, so each clump reads as a puff.
        const rim = d > 0.7 && dx + dy > 0.4 ? 1 : 0;
        px.push({ x, y, c: BLOOM[Math.max(0, shadeOf(x, y, dx, dy, c.back, rnd) - rim)], d: Math.min(1, d) });
      }
    }
    if (px.length === 0) px.push({ x: Math.round(c.x), y: Math.round(c.y), c: BLOOM[shadeOf(c.x, c.y, 0, -0.5, c.back, rnd)], d: 0 });
    // The blossom opens once the wood is in, from the crown's middle out,
    // the back layer first.
    const spread = Math.hypot((c.x - ecx) / erx, (c.y - ecy) / ery);
    return group("clump", px, 0.52 + (c.back ? 0 : 0.1) + clamp(spread, 0, 1) * 0.3 + rnd() * 0.04);
  };

  // The cap's clumps join each layer after the tree's own are built, so the
  // tree's seed is spent in the same order as before; the front layer is
  // then drawn bottom to top (a stable sort, so the old order holds).
  const back = [
    ...clumps.filter((c) => c.back).map((c) => clumpGroup(c)),
    ...cap.filter((c) => c.back).map((c) => clumpGroup(c, capRand)),
  ];
  const ownFront = clumps
    .filter((c) => !c.back)
    .sort((a, b) => b.y - a.y)
    .map((c) => ({ y: c.y, g: clumpGroup(c) }));
  const capFront = cap.filter((c) => !c.back).map((c) => ({ y: c.y, g: clumpGroup(c, capRand) }));
  const front = [...ownFront, ...capFront].sort((a, b) => b.y - a.y).map((f) => f.g);
  groups.push(...wood.map((w) => w.g), ...back, ...front);

  const crown = Math.min(...groups.flatMap((g) => g.px.map((p) => p.y)));
  for (const g of groups) g.lift = g.kind === "ground" ? 0 : clamp((GROUND - g.cy) / (GROUND - crown), 0, 1);
  // Petals leave from the crown's outer clumps.
  const shedders = front.filter((g) => g.lift > 0.45);
  return { groups, shedders };
}

let built: ReturnType<typeof buildTree> | null = null;

export type BlossomTree = {
  /** Grows the tree, or if it is up, shakes it and keeps it up longer. */
  grow: () => void;
  shake: () => void;
  destroy: () => void;
};

/**
 * Draws the tree into a canvas. The canvas is set to the tree's own grid;
 * size it with CSS and `image-rendering: pixelated`. `onGone` runs once the
 * tree has sunk away.
 */
export function mountBlossomTree(canvas: HTMLCanvasElement, { onGone }: { onGone?: () => void } = {}): BlossomTree {
  built ??= buildTree();
  const tree = built;
  canvas.width = TREE_W;
  canvas.height = TREE_H;
  const ctx = canvas.getContext("2d");

  let up = false;
  let start = 0;
  let until = 0;
  let shakeAt = -Infinity;
  let falling: Petal[] = [];
  let landed: Petal[] = [];
  let frame = 0;
  let last = 0;
  let tick = 0;

  const shed = (count: number) => {
    for (let i = 0; i < count && falling.length < MAX_FALLING; i += 1) {
      const g = tree.shedders[Math.floor(Math.random() * tree.shedders.length)];
      const p = g.px[Math.floor(Math.random() * g.px.length)];
      falling.push({
        x: p.x,
        y: p.y,
        vx: WIND * (0.2 + Math.random() * 0.5),
        vy: 0.25 + Math.random() * 0.35,
        ph: Math.random() * Math.PI * 2,
        c: BLOOM[3 + Math.floor(Math.random() * 4)],
      });
    }
  };

  /** How far the wind pushes a group, in tree pixels, at full lift. */
  const windAt = (now: number, g: Group) => {
    const s = now / 1000;
    // Gusts that come and go, and the breeze travelling across the crown.
    const gust = 0.5 + 0.5 * Math.sin(s * 0.55) * Math.sin(s * 1.37 + 1.1);
    const wave = Math.sin(s * 2.1 - g.cx * 0.16 * WIND);
    let push = WIND * (0.5 + gust * 1.1) * (0.65 + 0.35 * wave);
    // The shake: a spring that rings down over a little over a second.
    const k = (now - shakeAt) / 1000;
    if (k >= 0 && k < 1.4) push += Math.sin(k * Math.PI * 2 * 2.3) * 4 * Math.exp(-k * 2.6);
    return push;
  };

  const stop = () => {
    cancelAnimationFrame(frame);
    frame = 0;
    up = false;
    falling = [];
    landed = [];
    ctx?.clearRect(0, 0, TREE_W, TREE_H);
  };

  const draw = (now: number) => {
    if (!ctx || !up) return;
    frame = requestAnimationFrame(draw);
    if (now - last < 1000 / FPS) return;
    last = now;
    tick += 1;

    const grow = Math.min(1, (now - start) / GROW_MS);
    // Sinking and fading, once its time is up.
    const sink = now > until ? Math.min(1, (now - until) / SINK_MS) : 0;
    if (sink >= 1) {
      stop();
      onGone?.();
      window.dispatchEvent(new Event(BLOSSOM_GONE_EVENT));
      return;
    }
    const drop = Math.round(sink * sink * 12);
    const shaking = now - shakeAt < 1200;

    ctx.clearRect(0, 0, TREE_W, TREE_H);
    ctx.globalAlpha = 1 - sink;

    for (const p of landed) {
      ctx.fillStyle = p.c;
      ctx.fillRect(Math.round(p.x), Math.round(p.y) + drop, 1, 1);
    }

    for (const g of tree.groups) {
      if (g.at > grow) continue;
      let dx = 0;
      let dy = 0;
      if (g.kind !== "ground" && g.lift > 0) {
        dx = Math.round(windAt(now, g) * grow * g.lift ** 1.5);
        if (g.kind === "clump") {
          dy = Math.round(Math.abs(dx) * 0.2 * Math.sin(now / 260 + g.cx));
          // The rustle: a clump jumps a pixel and holds there a frame or two.
          if (g.hold > 0) g.hold -= 1;
          else if (Math.random() < (shaking ? 0.35 : 0.035) * g.lift) {
            g.jx = Math.random() < 0.5 ? -1 : 1;
            g.jy = Math.random() < 0.3 ? -1 : 0;
            g.hold = 1 + Math.floor(Math.random() * 2);
          } else {
            g.jx = 0;
            g.jy = 0;
          }
          dx += g.jx;
          dy += g.jy;
        }
      }
      // A clump opening: its middle first, then out to its edge.
      const open = g.kind === "clump" ? clamp((grow - g.at) / 0.06, 0, 1) : 1;
      for (const p of g.px) {
        if (p.d > open + 0.01) continue;
        ctx.fillStyle = p.c;
        ctx.fillRect(p.x + dx, p.y + dy + drop, 1, 1);
      }
    }

    if (grow >= 1 && !sink && Math.random() < (shaking ? 0.9 : 0.22)) shed(shaking ? 2 : 1);

    falling = falling.filter((p) => {
      p.x += p.vx + Math.sin(p.ph + tick * 0.55) * 0.3;
      p.y += p.vy;
      if (p.y >= GROUND + 1) {
        if (landed.length >= MAX_LANDED) landed.shift();
        landed.push({ ...p, y: GROUND + 1 + Math.floor(Math.random() * 2) });
        return false;
      }
      if (p.x < -2) return false;
      // Turning as it falls: a dot, then a sliver, then a dot.
      ctx.fillStyle = p.c;
      ctx.fillRect(Math.round(p.x), Math.round(p.y) + drop, Math.sin(p.ph + tick * 0.9) > 0.3 ? 2 : 1, 1);
      return true;
    });
    ctx.globalAlpha = 1;
  };

  const shake = () => {
    if (!up) return;
    shakeAt = performance.now();
    shed(22);
  };

  return {
    grow() {
      const now = performance.now();
      if (up) {
        until = Math.max(until, now + LIFE_MS * 0.6);
        shake();
        return;
      }
      up = true;
      start = now;
      until = now + LIFE_MS;
      shakeAt = -Infinity;
      last = 0;
      frame = requestAnimationFrame(draw);
    },
    shake,
    destroy: stop,
  };
}

/* The bottom-left corner, for a page without a name to grow beside: one
   fixed canvas on <body>, gone with the tree. */
let corner: { canvas: HTMLCanvasElement; tree: BlossomTree } | null = null;

/** Grows the tree in the page's bottom-left corner. */
export function growBlossomTree() {
  if (corner) {
    corner.tree.grow();
    return;
  }
  const scale = window.innerWidth < 640 ? 3 : 4;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    left: "0",
    bottom: "0",
    width: `${TREE_W * scale}px`,
    height: `${TREE_H * scale}px`,
    zIndex: "8999",
    cursor: "pointer",
    touchAction: "manipulation",
    imageRendering: "pixelated",
  });
  const tree = mountBlossomTree(canvas, { onGone: removeBlossomTree });
  canvas.addEventListener("pointerdown", () => tree.shake());
  document.body.append(canvas);
  corner = { canvas, tree };
  tree.grow();
}

export function removeBlossomTree() {
  if (!corner) return;
  corner.tree.destroy();
  corner.canvas.remove();
  corner = null;
}
