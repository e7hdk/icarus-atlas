/** Draws the atlas's mark, the Quill Star, and every cut of it the site ships.
 *  The feather that fell from Icarus's wing is the teller's pen, and its nib is
 *  a star. The mark is built from a few numbers (a spine, two vane profiles,
 *  the barb splits), so a change to its shape is made here and never by hand
 *  in the files:
 *
 *    public/brand/mark.svg        the full mark, for a title card and anything large
 *    public/brand/mark-small.svg  the bar's cut: a bigger star, a fuller plume, no dust
 *    src/app/icon.svg             the favicon: the small cut on its own piece of sky
 *    src/app/apple-icon.png       the touch icon, square (the system rounds it)
 *    public/brand/share.png       the share card of every page without its own
 *
 *  The two PNGs are drawn by `next/og`, as the atlas's share cards are.
 *
 *  Run with: pnpm brand:draw   (offline; rerun only when the mark changes) */

import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { ImageResponse } from 'next/og';

type Pt = [number, number];
type Curve = { at: (t: number) => Pt; normal: (t: number) => Pt };
/** One side of a vane: its widest reach, its outline from base (0) to tip (1), where the barbs split. */
type Side = { width: number; shape: (s: number) => number; notches: number[] };
type Cut = { depth: number; gap: number; keep: number; density: number };

const f = (n: number) => (Math.round(n * 10) / 10).toString();
const add = (a: Pt, b: Pt): Pt => [a[0] + b[0], a[1] + b[1]];
const sub = (a: Pt, b: Pt): Pt => [a[0] - b[0], a[1] - b[1]];
const mul = (a: Pt, k: number): Pt => [a[0] * k, a[1] * k];

/** A smooth run through points (Catmull-Rom as cubics), opening or continuing a path. */
function smooth(points: Pt[], move: boolean): string {
  let d = `${move ? 'M' : 'L'}${f(points[0][0])} ${f(points[0][1])}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1 = add(p1, mul(sub(p2, p0), 1 / 6));
    const c2 = sub(p2, mul(sub(p3, p1), 1 / 6));
    d += `C${f(c1[0])} ${f(c1[1])} ${f(c2[0])} ${f(c2[1])} ${f(p2[0])} ${f(p2[1])}`;
  }
  return d;
}

function cubicCurve(p0: Pt, p1: Pt, p2: Pt, p3: Pt): Curve {
  const at = (t: number): Pt => {
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
    ];
  };
  // The normal points to the left of the direction of travel (y runs down the screen).
  const normal = (t: number): Pt => {
    const u = 1 - t;
    const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
    const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
    const length = Math.hypot(dx, dy) || 1;
    return [-dy / length, dx / length];
  };
  return { at, normal };
}

/** A vane's outline: nothing at either end, 1 at its belly. */
function profile(rise: number, fall: number): (s: number) => number {
  const peak = rise / (rise + fall);
  const most = Math.pow(peak, rise) * Math.pow(1 - peak, fall);
  return (s) => (s <= 0 || s >= 1 ? 0 : (Math.pow(s, rise) * Math.pow(1 - s, fall)) / most);
}

const NO_SIDE: Side = { width: 0, shape: () => 0, notches: [] };

/** A feather's vane round its spine, as one closed path. A split runs from the
 *  edge back toward the spine and the base, the way barbs part. */
function vane(curve: Curve, from: number, to: number, left: Side, right: Side, cut: Cut): string {
  const edge = (side: Side, sign: number, t: number, part = 1): Pt =>
    add(curve.at(t), mul(curve.normal(t), sign * side.width * side.shape((t - from) / (to - from)) * part));
  const run = (side: Side, sign: number, a: number, b: number): Pt[] => {
    const steps = Math.max(5, Math.round(Math.abs(b - a) * cut.density));
    return Array.from({ length: steps + 1 }, (_, i) => edge(side, sign, a + ((b - a) * i) / steps));
  };
  const point = (p: Pt) => `L${f(p[0])} ${f(p[1])}`;
  let d = '';
  let start = from;
  // Up the left side, base to tip.
  for (const notch of [...left.notches].sort((a, b) => a - b)) {
    d += smooth(run(left, 1, start, notch), d === '') + point(edge(left, 1, notch - cut.depth, cut.keep));
    start = notch + cut.gap;
  }
  d += smooth(run(left, 1, start, to), d === '');
  // Down the right side, tip to base.
  start = to;
  for (const notch of [...right.notches].sort((a, b) => b - a)) {
    d += smooth(run(right, -1, start, notch + cut.gap), false) + point(edge(right, -1, notch - cut.depth, cut.keep));
    start = notch;
  }
  return d + smooth(run(right, -1, start, from), false) + 'Z';
}

/** A tapered stroke along a curve: the quill's shaft. */
function taper(curve: Curve, from: number, to: number, half: (s: number) => number): string {
  const steps = 24;
  const side = (sign: number): Pt[] =>
    Array.from({ length: steps + 1 }, (_, i) => {
      const t = from + ((to - from) * i) / steps;
      return add(curve.at(t), mul(curve.normal(t), sign * half(i / steps)));
    });
  return smooth(side(1), true) + smooth(side(-1).reverse(), false) + 'Z';
}

/** The atlas's four-pointed spark, `waist` its pinch between the points. */
function spark(cx: number, cy: number, tall: number, wide: number, waist: number): string {
  const k = Math.min(tall, wide) * waist;
  const p: Pt[] = [[0, -tall], [k, -k], [wide, 0], [k, k], [0, tall], [-k, k], [-wide, 0], [-k, -k]];
  const at = (i: number) => `${f(cx + p[i % 8][0])} ${f(cy + p[i % 8][1])}`;
  return `M${at(0)}` + [1, 3, 5, 7].map((i) => `Q${at(i)} ${at(i + 1)}`).join('') + 'Z';
}

/** Gradient ids carry a prefix, so two cuts on one page never share a name. */
const goldFill = (id: string) =>
  `<radialGradient id="${id}" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#fffdf2"/><stop offset="0.38" stop-color="#fde68a"/><stop offset="1" stop-color="#f6b93b"/></radialGradient>`;
const plumeFill = (id: string, from: Pt, to: Pt, gold: number, pink: number) =>
  `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${from[0]}" y1="${from[1]}" x2="${to[0]}" y2="${to[1]}"><stop offset="${gold}" stop-color="#ffd27a"/><stop offset="${pink}" stop-color="#ff5c9d"/><stop offset="0.66" stop-color="#7c4dff"/><stop offset="1" stop-color="#19e3ff"/></linearGradient>`;
const haloFill = (id: string, at: Pt, r: number, alpha: number) =>
  `<radialGradient id="${id}" gradientUnits="userSpaceOnUse" cx="${at[0]}" cy="${at[1]}" r="${r}"><stop offset="0" stop-color="#fcd34d" stop-opacity="${alpha}"/><stop offset="0.45" stop-color="#fcd34d" stop-opacity="${f(alpha * 0.28)}"/><stop offset="1" stop-color="#fcd34d" stop-opacity="0"/></radialGradient>`;

const svg = (defs: string, body: string) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Icarus Atlas">\n<defs>${defs}</defs>\n${body}\n</svg>\n`;

/** The full mark: the plume, its sheen on the leading half, the shaft, three
 *  sparks of dust off the tip, and the star in its halo. */
function fullMark(): string {
  const star: Pt = [130, 386];
  const tip: Pt = [446, 60];
  const spine = cubicCurve(star, [216, 330], [384, 264], tip);
  const lead: Side = { width: 34, shape: profile(0.6, 1.0), notches: [0.62] };
  const trail: Side = { width: 62, shape: profile(0.66, 1.2), notches: [0.44, 0.68] };
  const cut: Cut = { depth: 0.1, gap: 0.026, keep: 0.16, density: 48 };
  const dust: [number, number, number, string, number][] = [
    [470, 176, 15, '#19e3ff', 0.9],
    [366, 50, 10, '#c084fc', 0.85],
    [482, 256, 8, '#19e3ff', 0.6],
  ];
  return svg(
    goldFill('gold') + haloFill('halo', star, 124, 0.5) + plumeFill('plume', star, tip, 0.12, 0.34),
    `<circle cx="${star[0]}" cy="${star[1]}" r="124" fill="url(#halo)"/>` +
      `<path d="${vane(spine, 0.17, 1, lead, trail, cut)}" fill="url(#plume)"/>` +
      `<path d="${vane(spine, 0.17, 1, lead, NO_SIDE, cut)}" fill="#fff" opacity="0.16"/>` +
      `<path d="${taper(spine, 0.02, 0.92, (s) => 5.6 * (1 - 0.86 * s))}" fill="#fff6dc"/>` +
      dust.map(([x, y, r, fill, opacity]) => `<path d="${spark(x, y, r, r, 0.16)}" fill="${fill}" opacity="${opacity}"/>`).join('') +
      `<path d="${spark(star[0], star[1], 90, 70, 0.15)}" fill="url(#gold)"/>`,
  );
}

/** The mark for small sizes: it fills its square, the star is bigger, the plume
 *  fuller, the splits wider, and there is no dust to turn to noise. */
function smallMark(ids: string): { defs: string; art: string; star: Pt } {
  const star: Pt = [134, 372];
  const tip: Pt = [486, 30];
  const spine = cubicCurve(star, [232, 312], [418, 246], tip);
  const lead: Side = { width: 46, shape: profile(0.6, 1.0), notches: [0.64] };
  const trail: Side = { width: 84, shape: profile(0.66, 1.2), notches: [0.46, 0.7] };
  const cut: Cut = { depth: 0.11, gap: 0.04, keep: 0.2, density: 40 };
  return {
    star,
    defs: goldFill(`${ids}gold`) + plumeFill(`${ids}plume`, star, tip, 0.14, 0.36),
    art:
      `<path d="${vane(spine, 0.2, 1, lead, trail, cut)}" fill="url(#${ids}plume)"/>` +
      `<path d="${vane(spine, 0.2, 1, lead, NO_SIDE, cut)}" fill="#fff" opacity="0.16"/>` +
      `<path d="${taper(spine, 0.02, 0.92, (s) => 8.5 * (1 - 0.84 * s))}" fill="#fff6dc"/>` +
      `<path d="${spark(star[0], star[1], 122, 96, 0.17)}" fill="url(#${ids}gold)"/>`,
  };
}

/** The bar's cut: the small mark on nothing, the bar's own glow round it. */
function barMark(): string {
  const { defs, art } = smallMark('b');
  return svg(defs, art);
}

/** The small mark on its own piece of sky, so it reads on a light tab as on a
 *  dark one. `scale` is the mark's share of the tile. */
function tileMark(rounded: boolean, scale: number): string {
  const { defs, art, star } = smallMark('t');
  const sky = `<radialGradient id="tsky" gradientUnits="userSpaceOnUse" cx="170" cy="120" r="560"><stop offset="0" stop-color="#2a1a6b"/><stop offset="0.55" stop-color="#0e0730"/><stop offset="1" stop-color="#05020f"/></radialGradient>`;
  return svg(
    defs + sky + haloFill('thalo', star, 190, 0.42),
    `<rect width="512" height="512"${rounded ? ' rx="112"' : ''} fill="url(#tsky)"/>` +
      `<g transform="translate(256 256) scale(${scale}) translate(-256 -256)">` +
      `<circle cx="${star[0]}" cy="${star[1]}" r="190" fill="url(#thalo)"/>${art}</g>`,
  );
}

const asBackground = (drawing: string) => `url(data:image/svg+xml;base64,${Buffer.from(drawing).toString('base64')})`;

/** A square drawing as a PNG of `size` pixels. */
async function png(drawing: string, size: number): Promise<Buffer> {
  const image = new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', backgroundImage: asBackground(drawing), backgroundSize: '100% 100%' }} />,
    { width: size, height: size },
  );
  return Buffer.from(await image.arrayBuffer());
}

/** Deterministic specks of the card's sky: [x, y, radius, opacity]. */
const SPECKS: [number, number, number, number][] = [
  [84, 96, 2, 0.5], [210, 470, 1.5, 0.35], [300, 170, 1.5, 0.4], [150, 300, 1.5, 0.3],
  [420, 84, 1.5, 0.4], [330, 592, 2, 0.3], [820, 70, 1.5, 0.45], [968, 584, 1.5, 0.35],
  [1010, 160, 2, 0.4], [1100, 420, 2, 0.45], [1140, 230, 1.5, 0.3], [1040, 560, 1.5, 0.3],
];

/** The share card, set as the atlas's other cards are (satori's own face,
 *  spaced capitals). Everything sits in the middle square: some previews crop
 *  to it. */
async function shareCard(mark: string): Promise<Buffer> {
  const image = asBackground(mark);
  const card = new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', background: 'linear-gradient(160deg, #0b0522 0%, #05020f 55%, #0b0420 100%)', color: '#fdf6e3' }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: 1200, height: 630, display: 'flex', backgroundImage: 'radial-gradient(circle at 600px 250px, rgba(124, 77, 255, 0.26), rgba(124, 77, 255, 0) 420px)' }} />
        <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: 'absolute', top: 0, left: 0 }}>
          {SPECKS.map(([x, y, r, o], index) => (
            <circle key={index} cx={x} cy={y} r={r} fill="#e5e7eb" opacity={o} />
          ))}
        </svg>
        <div style={{ display: 'flex', width: 330, height: 330, marginTop: -26, backgroundImage: image, backgroundSize: '100% 100%' }} />
        <div style={{ display: 'flex', marginTop: 2, fontSize: 58, letterSpacing: 16 }}>
          <span>ICARUS</span>
          <span style={{ marginLeft: 34, color: '#fcd34d' }}>ATLAS</span>
        </div>
        <div style={{ display: 'flex', marginTop: 18, fontSize: 24, color: 'rgba(229, 231, 235, 0.78)' }}>
          Every figure a star, every story with more than one teller
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
  return Buffer.from(await card.arrayBuffer());
}

function write(path: string, content: string | Buffer): void {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, content);
  console.log(`${path}  ${(content.length / 1024).toFixed(1)} KB`);
}

async function main(): Promise<void> {
  const mark = fullMark();
  write('public/brand/mark.svg', mark);
  write('public/brand/mark-small.svg', barMark());
  write('src/app/icon.svg', tileMark(true, 0.9));
  write('src/app/apple-icon.png', await png(tileMark(false, 0.8), 180));
  write('public/brand/share.png', await shareCard(mark));
}

main().catch((error: unknown) => {
  console.error(error);
  process.exit(1);
});
