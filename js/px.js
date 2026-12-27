/* 도트 렌더러: 부위별 마스크를 1픽셀 단위로 찍고, 빛 방향에 따라 색 단계를 고른 뒤 외곽선을 두른다 */
const Px = {};
const hx = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), mixc = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
Px.ramp = c => { const b = hx(c), g = b.reduce((x, y) => x + y) / 3, d = mixc(b, [g, g, g], .1); return [mixc(d, [16, 8, 30], .62), mixc(d, [22, 10, 36], .34), d, mixc(d, g < 62 ? [150, 165, 215] : [255, 236, 200], .3), mixc(d, g < 62 ? [190, 205, 240] : [255, 248, 228], .6)]; };
const hash = n => { const x = Math.sin(n * 127.1) * 43758.5453; return x - Math.floor(x); };
Px.make = (W, H, draw) => {
  const t = document.createElement('canvas'); t.width = W; t.height = H;
  const x = t.getContext('2d', { willReadFrequently: true }), buf = new Array(W * H).fill(null);
  const mask = (p, o) => {
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, W, H);
    if (o.tr) { x.translate(o.tr[0], o.tr[1]); x.rotate((o.tr[2] || 0) * Math.PI / 180); x.scale(o.tr[3] || 1, o.tr[4] || o.tr[3] || 1); }
    x.fillStyle = x.strokeStyle = '#000'; x.lineCap = o.cap || 'round'; x.lineJoin = 'round';
    const q = new Path2D(p); if (o.w) { x.lineWidth = o.w; x.stroke(q); } else x.fill(q);
    const d = x.getImageData(0, 0, W, H).data, m = new Uint8Array(W * H); for (let i = 0; i < m.length; i++) m[i] = d[i * 4 + 3] > 118 ? 1 : 0; return m;
  };
  const api = (p, col, o = {}) => {
    const m = mask(p, o), r = Array.isArray(col) ? col : Px.ramp(col), at = (i, j) => i >= 0 && j >= 0 && i < W && j < H && m[j * W + i];
    let x0 = W, x1 = 0, y0 = H, y1 = 0; for (let k = 0; k < m.length; k++) if (m[k]) { const i = k % W, j = (k / W) | 0; if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
    if (o.clip) for (let i = 0; i < m.length; i++) if (!o.clip[i]) m[i] = 0;
    for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
      if (!at(i, j)) { if (!o.ns && buf[j * W + i] && (at(i + 1, j) || at(i, j - 1) || at(i - 1, j))) buf[j * W + i] = mixc(buf[j * W + i], [10, 5, 20], .5); continue; }
      let n = o.tone === undefined ? 2 : o.tone;
      if (!o.flat) {
        if (!at(i + 1, j) || !at(i, j - 1)) n++;
        if (!at(i - 1, j) || !at(i - 2, j) || !at(i, j + 1)) n--;
        if (!at(i - 1, j) && !at(i, j + 1)) n--;
        if (o.strand) {
          const dy = (o.oy - j) / 14.5, u = (i - o.ox) / Math.sqrt(Math.max(.12, 1 - Math.max(0, dy) ** 2)), h = hash(Math.floor(u * .52 + 400)), low = j - o.oy;
          if (h < .34 && low > -7 - h * 12) n--; else if (h > .74 && low > -4 && (i + j) % 5) n++;
          if (o.shine) { const d = j - o.shine - u * u * .035; if (Math.abs(d) < 1.3 && h > .2) n = 4 - (h < .5); else if (d > 1.2 && d < 3 && h > .55) n = 3; }
        }
        if (o.fold) { const k = (j - y0) / Math.max(1, y1 - y0), h = hash(Math.floor((i - (x0 + x1) / 2) / (1.6 + k * 2.4) + 90)); if (k > .22 && h < .36) n--; else if (k > .35 && h > .82) n++; }
        if (x1 - x0 > 40 && y1 - y0 > 30) { const v = (i - x0) / (x1 - x0) - (j - y0) / (y1 - y0) + ((i * 2 + j * 3) % 4 - 1.5) * .07; if (v < -.42) n--; else if (v > .42) n++; }
      }
      buf[j * W + i] = r[clamp(n, 0, 4)];
    }
    return m;
  };
  api.dot = (i, j, c) => { i = Math.round(i); j = Math.round(j); if (i >= 0 && j >= 0 && i < W && j < H) buf[j * W + i] = typeof c == 'string' ? hx(c) : c; };
  api.dark = (m, t) => { for (let i = 0; i < m.length; i++) if (m[i] && buf[i]) buf[i] = mixc(buf[i], [12, 6, 24], t); };
  draw(api, W, H);
  const im = new ImageData(W, H), set = (i, c, a = 255) => { im.data[i * 4] = c[0]; im.data[i * 4 + 1] = c[1]; im.data[i * 4 + 2] = c[2]; im.data[i * 4 + 3] = a; };
  const near = (i, j, r) => { for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (Math.abs(a) + Math.abs(b) <= r && i + a >= 0 && i + a < W && j + b >= 0 && j + b < H && buf[(j + b) * W + i + a]) return 1; return 0; };
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i; if (buf[k]) set(k, buf[k].map(v => clamp(Math.round((v - 96) * 1.14 + 100), 0, 255))); else if (near(i, j, 1)) set(k, [7, 5, 12]); else if (near(i, j, 2)) set(k, [7, 5, 12], 150); }
  const c = document.createElement('canvas'); c.width = W; c.height = H; c.getContext('2d').putImageData(im, 0, 0); return c;
};

/* 머리 모양: 머리 중심이 (0,0), 반지름 약 11, 오른쪽을 본다. b=뒤, f=앞, t=묶음 */
const HP = {
  side: { b: 'M-12 -4Q-15 9 -11 14L-5 11L2 12L-2 -8Z', f: 'M-12 5Q-15 -13 1 -13Q14 -12 12 3L10 -3Q8 -1 7 4Q6 -1 5 -2Q4 6 -1 8Q0 3 -1 0Q-4 5 -5 11L-9 13Q-12 11 -12 5Z' },
  bob: { b: 'M-12 -4Q-16 10 -11 15Q-6 16 -4 11L6 11Q9 15 12 13L11 -4Z', f: 'M-12 6Q-15 -13 1 -13Q14 -12 12 5L10 9L9 0L7 3L5 -2L3 3L1 -2L-1 3L-3 -1Q-5 5 -4 13Q-10 15 -12 6Z' },
  short: { b: 'M-11 -4Q-16 6 -16 12L-11 9L-10 14L-5 10L0 9L-2 -8Z', f: 'M-12 4Q-14 -13 2 -13Q14 -12 12 4L10 -2L8 1L6 -3Q3 1 -1 2L1 -1Q-3 3 -5 4L-6 9L-9 5Z' },
  long: { b: 'M-11 -6Q-17 14 -15 36L-9 38L-3 37L3 34L6 8L0 -8Z', f: 'M-12 2Q-14 -13 1 -13Q14 -12 12 2L-2 1L-4 21L-9 22L-12 16Z' },
  wave: { b: 'M-10 -8Q-20 2 -15 12Q-22 20 -15 28Q-20 36 -12 40L-4 36L3 37L6 10L0 -8Z', f: 'M-12 5Q-15 -13 2 -13Q14 -12 12 5Q11 -2 8 -5Q4 1 -2 1Q-6 3 -5 12L-9 16L-12 5Z' },
  sweep: { b: 'M-10 -8Q-18 8 -15 24L-17 32L-9 34L-2 30L5 31L6 8L0 -8Z', f: 'M-12 5Q-14 -13 2 -13Q15 -12 12 8Q11 0 8 -4L6 -6Q3 1 -3 2Q-6 6 -5 14L-10 18Z' },
  sweep2: { b: 'M-12 -4Q-14 6 -11 12L-4 11L-2 -8Z', f: 'M-12 4Q-15 -13 3 -14Q15 -12 12 2L10 -4Q6 -4 4 -6Q4 -1 -1 1L-1 -2Q-5 3 -5 9L-10 9Z' },
  part: { b: 'M-10 -8Q-17 12 -14 34L-8 38L-2 36L4 33L6 8L0 -8Z', f: 'M-12 8Q-15 -13 1 -13Q14 -12 12 9Q11 0 6 -5L4 -7Q0 -1 -4 3Q-5 10 -5 18L-10 19Z' },
  pony: { b: 'M-8 -10Q-24 -12 -23 4Q-22 18 -17 26Q-16 12 -12 6L-6 4Z', f: 'M-12 3Q-14 -13 1 -13Q14 -12 12 4L10 -2L7 2L5 -4Q1 2 -4 3L-6 9L-10 8Z' },
  messy: { b: 'M-11 -4L-17 4L-12 5L-15 12L-9 10L-6 14L-2 9L-2 -8Z', f: 'M-12 6L-19 3L-14 -1L-19 -8L-12 -8L-13 -16L-6 -12L-1 -20L3 -13L11 -17L11 -10L18 -9L13 -4L16 1L12 1L12 5L9 -1L8 4L5 -3L3 3L0 -2L-2 4L-4 1L-5 8L-9 7Z' },
  soft: { b: 'M-11 -4Q-15 4 -12 9Q-8 13 -4 10L-2 -8Z', f: 'M-12 5Q-17 1 -13 -4Q-16 -11 -9 -11Q-6 -17 0 -14Q7 -17 10 -11Q16 -9 13 -3Q15 1 12 4Q10 1 9 -1Q7 3 5 -1Q3 3 0 1Q-3 4 -5 3Q-5 9 -9 9Q-12 9 -12 5Z' },
  crop: { b: '', f: 'M-12 3L-12 -4Q-12 -13 1 -13Q13 -12 12 -4L11 0L9 -5L6 -3L3 -6L0 -3L-3 -5L-5 0L-6 6L-10 6Z' },
  slick: { b: 'M-8 -7Q-19 -10 -18 0Q-16 6 -8 3Z', f: 'M-12 4Q-14 -13 2 -13Q13 -12 11 -3Q8 -8 3 -7Q-4 -5 -5 2L-6 8L-10 7Z' },
  shag: { b: 'M-11 -4Q-17 8 -13 17L-9 14L-6 18L0 13L-2 -8Z', f: 'M-12 6Q-15 -13 1 -13Q14 -12 12 7Q11 1 9 -3Q6 -4 5 -6Q4 1 1 3Q1 -1 0 -3Q-4 4 -5 13L-9 15Z' },
  hood: { b: '', f: 'M-13 20Q-18 -16 2 -16Q15 -15 14 -2L12 -5Q10 -9 3 -9Q-5 -8 -5 4L-4 18L4 22L-8 24Z' },
  helm: { b: '', f: 'M-13 0Q-13 -15 1 -15Q13 -14 13 -2L17 1L-15 3Z' },
  twin: { b: 'M-9 -8Q-17 -9 -17 6Q-19 24 -16 37L-13 42L-11 35Q-12 22 -9 8L-5 0ZM8 -8Q15 -9 15 6Q17 23 15 34L12 39L10 32Q12 21 9 6Z', f: 'M-12 4Q-14 -13 1 -13Q14 -12 12 4L10 -2L8 3L5 -3L2 2L-1 -2L-4 3L-6 9L-10 8Z' },
  braid: { b: 'M-9 -8Q-16 0 -14 8L-17 13L-13 17L-17 23L-13 27L-16 33L-12 37L-14 43L-10 45L-8 38L-10 32L-7 27L-9 21L-6 16L-7 8L-2 0Z', f: 'M-12 5Q-14 -13 1 -13Q14 -12 12 5L10 -1L7 3L4 -3Q1 2 -3 3L-6 10L-10 9Z' },
  lpony: { b: 'M-8 -11Q-25 -13 -23 6Q-24 28 -19 42L-14 46L-13 34Q-15 14 -10 4L-4 0Z', f: 'M-12 3Q-14 -13 1 -13Q14 -12 12 6L10 -1L8 4L5 -4Q1 2 -4 3L-6 11L-10 9Z' },
  hime: { b: 'M-11 -6Q-17 14 -15 40L-9 43L-2 41L4 40L7 8L0 -8Z', f: 'M-12 12L-12 -2Q-14 -13 1 -13Q14 -12 12 3L12 11L9 11L8 0L-4 0L-5 14L-11 14Z' },
  sleek: { b: 'M-11 -5Q-15 3 -11 10L-5 8L-2 -8Z', f: 'M-12 4Q-14 -13 2 -13Q13 -12 11 -3Q8 -8 3 -7Q-4 -5 -5 2L-6 8L-10 7Z' },
  bun: { b: 'M-8 -9Q-18 -16 -19 -6Q-18 3 -9 0Z', f: 'M-12 3Q-14 -13 1 -13Q13 -12 11 -2Q6 -8 1 -7Q-4 -4 -6 3L-7 8L-10 7Z' },
  none: { b: '', f: '' }
};
/* 무기: 손잡이가 원점, 위쪽이 날. [경로, 색, 두께] */
const WPX = {
  sword: [['M0 5V-3', '#5a3a2c', 3], ['M-4 -3H4', '#b9923e', 2], ['M-1.500 -4L-1.500 -32L1 -37L2 -32L2 -4Z', 'S']],
  great: [['M0 9V-4', '#4a2e2a', 3], ['M-6 -4H6', '#8a8077', 3], ['M-4 -6L-4 -42L1 -50L5 -42L4 -6Z', 'S'], ['M0 -8V-38', '#6d6a78', 1]],
  scythe: [['M0 24V-34', '#4a2e2a', 2.4], ['M-2 -34Q18 -42 26 -18Q14 -30 -1 -28Z', 'S']],
  spear: [['M0 26V-32', '#4a2e2a', 2.4], ['M-3 -32L0 -45L3.500 -32L0 -29Z', 'S']],
  glaive: [['M0 28V-28', '#1f4a48', 2.4], ['M-3 -28H4', '#3fc7b0', 2], ['M-2 -29Q-6 -42 4 -52Q8 -40 3 -29Z', 'S']],
  halberd: [['M0 27V-36', '#4a2e2a', 2.4], ['M-1.500 -36L0.500 -48L2.500 -36Z', 'S'], ['M1 -33L5 -34L12 -39L14 -29L12 -20L5 -26L1 -25Z', 'S'], ['M-1 -33L-9 -30L-1 -26Z', 'S']],
  lance: [['M0 12V-2', '#4a2e2a', 3], ['M-7 0Q0 -6 7 0L1 -48L-1 -48Z', 'S'], ['M-8 1Q0 -5 8 1', '#b9923e', 2]],
  dagger: [['M0 4V-2', '#4a2e2a', 3], ['M-3 -2H3', '#8a8077', 2], ['M-1.500 -3L-1 -17L1 -21L2 -3Z', 'S']],
  hammer: [['M0 14V-26', '#4a2e2a', 3], ['M-10 -26H11V-38H-9Z', 'S']],
  mace: [['M0 9V-18', '#4a2e2a', 3], ['M-6 -18H6L9 -24L6 -31H-6L-9 -24Z', 'S'], ['M0 -31V-35M9 -24H12M-9 -24H-12', '#8a8077', 2]],
  bat: [['M0 6L1 -30', '#94603a', 5], ['M0 -18H2M0 -24H2', '#d8cdb8', 6], ['M0 6V-4', '#3a2a26', 3]],
  axe: [['M0 18V-34', '#4a2e2a', 3], ['M0 -31L6 -34L15 -39L17 -27L15 -14L6 -21L0 -23Z', 'S'], ['M0 -30L-7 -27L0 -24Z', 'S']],
  staff: [['M0 27V-36', '#3f3230', 3], ['M0 -37V-41', '#d9b45b', 5]],
  bow: [['M-1 -16Q12 0 -1 16', '#5b3c28', 3], ['M-1 -16L-1 16', '#cfc8c0', 1], ['M-5 0H15', 'S', 1.6]],
  fist: [['M-4 3H5V-6H-4Z', 'S'], ['M-3 -7L-2 -10M1 -7L2 -10M4 -6L6 -9', '#8a8077', 2]],
  claw2: [['M-3 2H4V-5H-3Z', 'S'], ['M-3 -5L-5 -17M0 -5L0 -19M4 -5L7 -16', '#e6dccf', 2]],
  claw: [['M0 4Q-8 -12 4 -24Q14 -34 24 -28Q12 -26 10 -18Q18 -20 22 -14Q10 -14 6 -2Z', '#6d7a34'], ['M-1 -4Q0 -16 10 -24', '#a9b95e', 1.4]],
  rifle: [['M-2 10L2 8L1 -4L-2 -4Z', '#6a4530'], ['M0 -2V-34', 'S', 2.6], ['M-3 -2V-10', '#33262a', 3], ['M0 -34V-42', '#8a8077', 1.2]],
  pistol: [['M-3 4L1 3L1 -3L-3 -3Z', '#3a2a26'], ['M0 -2V-15', 'S', 4], ['M0 -4H-4', '#8a8077', 1.6]],
  xbow: [['M0 8V-22', '#5b3c28', 4], ['M-14 -14Q0 -28 14 -14', 'S', 2.4], ['M-14 -14L0 -4L14 -14', '#cfc8c0', 1], ['M0 -4V-28', '#e6dccf', 1.4]],
  harpoon: [['M0 26V-34', '#5b4636', 2.6], ['M-5 -30L0 -46L5 -30L1.500 -33V-28H-1.500V-33Z', 'S'], ['M-3 -20H3M-3 -17H3', '#cdbf9a', 1.4]],
  brush: [['M0 20V-28', '#7a5230', 2.6], ['M-3 -28H3L4 -33H-4Z', '#b9923e'], ['M-4 -33Q-5 -42 1 -48Q5 -40 4 -33Z', '#c8322c']],
  kara: [['M0 5V-3', '#2a2024', 3.4], ['M-2 -3Q-3 -14 9 -19Q4 -11 3 -3Z', 'S'], ['M0 7l.1 .1', '#8a8077', 5]],
  ladle: [['M0 12V-20', '#9a9088', 2.4], ['M-6 -20H6Q6 -29 0 -29Q-6 -29 -6 -20Z', 'S']],
  parasol: [['M0 16V-28', '#6a4a3a', 1.8], ['M-19 -22Q0 -46 19 -22Q13 -26 9 -21Q4 -26 0 -21Q-4 -26 -9 -21Q-13 -26 -19 -22Z', '#a3202e'], ['M0 -36V-41', '#d9b45b', 2]],
  cane: [['M0 26V-16', '#2a1d1c', 2.6], ['M-5 -17Q0 -22 4 -16', '#d9b45b', 3]],
  syringe: [['M0 8V2', '#8a8077', 2], ['M-4 8H4', '#8a8077', 2], ['M-3 2H3V-18H-3Z', '#8ff0d0'], ['M0 -18V-28', 'S', 1.4]],
  saw: [['M0 8V-6', '#3a2a26', 4], ['M-5 -6L-5 -34L-2 -38H2L5 -34L5 -6Z', 'S'], ['M5 -8L8 -11L5 -14L8 -17L5 -20L8 -23L5 -26L8 -29L5 -32', '#e8a23a', 1.8]],
  nail: [['M0 8V-30', '#a59a8c', 3.4], ['M-6 8H6', '#d8cdb8', 4], ['M-2 -30L0 -42L2 -30Z', 'S']],
  hook: [['M0 5V-4', '#4a2e2a', 3.4], ['M0 -4V-12Q0 -22 9 -21Q15 -18 12 -11', 'S', 2.8]],
  fan: [['M0 4V-2', '#3a2a26', 2.4], ['M0 -2L-14 -16Q-8 -26 0 -26Q8 -26 14 -16Z', '#b3202e'], ['M0 -2V-24M0 -2L-8 -21M0 -2L8 -21', '#f0d8a0', 1]],
  pen: [['M0 14V-22', '#23232e', 3.4], ['M-2 -22H2L0 -32Z', '#d9b45b']],
  pipe: [['M0 5V-14', '#5a3326', 2], ['M-1 -14Q-1 -19 5 -19V-14Z', '#b9923e']],
  horn: [['M0 6V-26', '#3a2a40', 4.6], ['M0 -22L-7 -30M1 -14L8 -22', '#6a5a78', 3], ['M-4 -26L0 -40L5 -26Z', 'S']],
  bspear: [['M0 28V-30', '#5a1018', 2.8], ['M-4 -28L0 -52L4 -28L0 -24Z', '#d2202c'], ['M0 -18L-7 -24M0 -12L7 -18M0 -6L-7 -12', '#d2202c', 1.8]],
  podao: [['M0 24V-14', '#3a1f1c', 3], ['M0 -10V-13', '#e8c060', 5], ['M-4 -14L-5 -40L3 -54L8 -44L7 -14Z', 'S'], ['M-4 -18V-36', '#ff8a3a', 1.6], ['M-7 -20H-4M-7 -26H-4M-7 -32H-4', '#5a5560', 3]],
  none: []
};
const REST = { podao: 134, rifle: 62, pistol: 84, xbow: 74, harpoon: 16, brush: 14, kara: 120, ladle: 24, parasol: -14, cane: 0, syringe: 70, saw: 120, nail: 128, hook: 40, fan: 34, pen: 22, pipe: 60, horn: 20, bspear: 12, book: 0, sword: 128, great: 146, scythe: 14, spear: 10, glaive: 12, halberd: 24, lance: 62, dagger: 110, hammer: 150, mace: 118, bat: -52, axe: 27, staff: 4, bow: 0, fist: 100, claw2: 150, claw: 96, none: 0 };
/* 자세: 골반, 목, 두 발, 뒷손, 앞손, 무기 각도 */
const POSE = {
  idle0: l => ({ hip: [46, 62], nk: [47, 40], f: [[40, 90], [53, 90]], h: [[38, 60], [58, 58]], wa: REST[l.w] }),
  idle1: l => ({ hip: [46, 62], nk: [47, 41], f: [[40, 90], [53, 90]], h: [[38, 61], [58, 59]], wa: REST[l.w] + 2 }),
  wind: () => ({ hip: [43, 64], nk: [40, 43], f: [[33, 90], [55, 90]], h: [[50, 54], [32, 42]], wa: -58, up: 1 }),
  hit: () => ({ hip: [50, 66], nk: [58, 47], f: [[29, 90], [66, 90]], h: [[44, 58], [75, 56]], wa: 98 }),
  hurt: () => ({ hip: [43, 63], nk: [37, 44], f: [[42, 90], [54, 90]], h: [[28, 54], [48, 60]], wa: 140, eye: 1 }),
  guard: () => ({ hip: [45, 64], nk: [44, 43], f: [[37, 90], [55, 90]], h: [[52, 52], [58, 50]], wa: -8 })
};
Px.S = 196; Px.OX = 48; Px.OY = 66;
Px.human = (l, pose) => Px.make(Px.S, Px.S, (L) => {
  const q = POSE[pose](l), sg = l.sg || '#d9b45b', c = l.c || '#2b2a33', sk = l.sk || '#f3d3bd', fit = l.fit || 'coat', wd = l.bw || 1, steel = l.mir ? '#bfeaf5' : '#c9ccd6';
  const ox = Px.OX, oy = Px.OY, sc = l.z || 1, T = (x, y) => [(46 + (x - 46) * sc + ox), (90 + (y - 90) * sc + oy)], s = p => T(p[0], p[1]).map(v => v.toFixed(1)).join(' ');
  const [hx0, hy] = q.hip, [nx, ny] = q.nk, ln = (nx - hx0), sh1 = [nx - 6 * wd, ny + 4], sh2 = [nx + 6 * wd, ny + 4], sw = w => w * sc;
  const limb = (a, b, m, col, w, o = {}) => L(`M${s(a)}Q${s(m)} ${s(b)}`, col, { w: sw(w), ...o });
  const weap = () => { const [x, y] = T(...q.h[1]); for (const [p, col, w] of WPX[l.w] || []) L(p, col == 'S' ? steel : col, { w, cap: 'butt', tr: [x, y, q.wa, l.w == 'great' || l.w == 'fist' ? 1.08 : 1] }); };
  const hd = T(nx + 2 + ln * .15, ny - 10), HR = { tr: [hd[0], hd[1], ln * .5, 1.12] }, h = HP[l.h] || HP.none, hs = { ...HR, strand: .22, ox: hd[0], oy: hd[1], shine: hd[1] - 6 };
  const poly = a => 'M' + a.map(s).join('L') + 'Z', dark = '#2a2633', shirt = '#e6dfd6', big = fit == 'coat' || fit == 'army' || fit == 'jade' || fit == 'collar' || fit == 'scarf' || fit == 'haori' || fit == 'worn' || fit == 'fur';
  const sleeve = fit == 'vest' || fit == 'brace' || fit == 'open' ? shirt : c;
  if (q.up) weap();
  if (fit == 'cape' || fit == 'drape') { const tail = nx - hx0; L(poly([[nx - 7, ny + 2], [nx + 7, ny + 2], [hx0 + 11 - tail, 82], [hx0 + 4 - tail, 79], [hx0 - 2 - tail, 84], [hx0 - 9 - tail, 80], [hx0 - 16 - tail, 84]]), fit == 'drape' ? '#d9d6d2' : c, { fold: .15, tone: 1 }); }
  if (h.b) L(h.b, l.hc, { ...hs, shine: 0, tone: 1 });
  if (l.tip) L('M-15 30L-15 38L-3 38L3 34L3 28Z', l.tip, { ...HR, ns: 1, tone: 1 });
  /* 뒷팔 */
  limb(sh1, q.h[0], [(sh1[0] + q.h[0][0]) / 2 - 3, (sh1[1] + q.h[0][1]) / 2], sleeve, 5.4 * wd, { tone: 1 }); L(`M${s(q.h[0])}l.1 .1`, sk, { w: 4.4, tone: 1 });
  /* 다리 */
  const pants = fit == 'brace' ? '#2e3a5c' : dark;
  for (const i of [0, 1]) { const f = q.f[i], hp = [hx0 + (i ? 3 : -3) * wd, hy], kn = [(hp[0] + f[0]) / 2 + 2, (hp[1] + f[1]) / 2]; limb(hp, [f[0], f[1] - 4], kn, pants, 6.4 * wd, { tone: i ? 2 : 1 }); L(poly([[f[0] - 3, f[1] - 5], [f[0] + 2.5, f[1] - 5], [f[0] + 6, f[1] - 1], [f[0] + 6, f[1]], [f[0] - 3, f[1]]]), '#33211f', { tone: i ? 2 : 1 }); L(`M${s([f[0] - 3, f[1] - 8])}L${s([f[0] + 2.6, f[1] - 8])}`, i ? sg : '#4a3a36', { w: 1.6, cap: 'butt', tone: i ? 2 : 1 }); const t = T(f[0] + 4, f[1] - 2); if (i) { L.dot(t[0], t[1], '#b98a6a'); L.dot(t[0] - 1, t[1] - 1, '#8a5f4a'); } }
  /* 몸통 */
  const tor = poly([[nx - 6.5 * wd, ny + 2], [nx + 6.5 * wd, ny + 2], [nx + 7 * wd, ny + 9], [hx0 + 5.5 * wd, hy + 1], [hx0 - 5.5 * wd, hy + 1], [nx - 7 * wd, ny + 9]]);
  L(tor, fit == 'army' || fit == 'cape' && l.mask ? c : shirt, { fold: .5 });
  L(`M${s([nx + 2, ny + 3])}L${s([nx + 4, ny + 6])}L${s([(nx + hx0) / 2 + 4, (ny + hy) / 2 + 3])}L${s([(nx + hx0) / 2 + 2, (ny + hy) / 2 + 5])}L${s([(nx + hx0) / 2 + .5, (ny + hy) / 2 + 2])}Z`, l.tie || sg);
  const cy = fit == 'army' || fit == 'haori' ? 80 : fit == 'worn' || fit == 'fur' ? 75 : 78, dx = (hx0 - nx) * .8;
  if (big) {
    L(poly([[nx - 7.5 * wd, ny + 2], [nx - 1, ny + 1], [nx + 1, hy - 6], [hx0 + 1, cy - 2], [hx0 - 6 + dx, cy + 1], [hx0 - 12 * wd + dx, cy]]), c, { fold: .35 });
    L(poly([[nx + 7.5 * wd, ny + 2], [nx + 4.5, ny + 1], [nx + 5.5, hy - 6], [hx0 + 5, cy - 4], [hx0 + 10 * wd + dx, cy - 1]]), c, { fold: .35 });
    if (fit == 'haori' || fit == 'jade') L(`M${s([nx - 1, ny + 2])}L${s([nx + 1.5, hy - 5])}L${s([hx0 + 1, cy - 3])}`, sg, { w: 1.6 });
  }
  if (l.skirt) { const y = l.skl || 82, k = [(q.f[0][0] + q.f[1][0]) / 2 - hx0]; L(poly([[hx0 - 5.5 * wd, hy - 3], [hx0 + 5.5 * wd, hy - 3], [hx0 + 11 * wd + k[0] * .5, y - 1], [hx0 + 4 + k[0] * .5, y + 1], [hx0 - 4 + k[0] * .5, y], [hx0 - 11 * wd + k[0] * .5, y + 1]]), l.skirt, { fold: .3 }); L(`M${s([hx0 - 10.6 * wd + k[0] * .5, y - 1])}L${s([hx0 + 10.6 * wd + k[0] * .5, y - 2])}`, sg, { w: 1.3, cap: 'butt' }); }
  if (l.apron) L(poly([[nx - 3, ny + 7], [nx + 5, ny + 7], [hx0 + 6, hy], [hx0 + 7, 77], [hx0 - 4, 78], [hx0 - 4, hy]]), l.apron, { fold: .5 });
  if (fit == 'open' || fit == 'vest') { L(poly([[nx - 7 * wd, ny + 2], [nx - 1, ny + 2], [nx, hy - 8], [hx0 - (fit == 'vest' ? 0 : 1), hy + 2], [hx0 - 7 * wd, hy + 2]]), c, { fold: .4 }); L(poly([[nx + 7 * wd, ny + 2], [nx + 5, ny + 2], [nx + 5.5, hy - 8], [hx0 + (fit == 'vest' ? 3 : 4.5), hy + 2], [hx0 + 6.5 * wd, hy + 2]]), c); }
  if (fit == 'brace') { L(`M${s([nx - 4, ny + 2])}L${s([hx0 - 3, hy])}M${s([nx + 5, ny + 2])}L${s([hx0 + 5, hy])}`, sg, { w: 1.7 }); }
  if (fit == 'brace' || fit == 'army') { L(`M${s([hx0 - 6 * wd, hy])}L${s([hx0 + 6 * wd, hy])}`, '#3a2a24', { w: 2.6, cap: 'butt' }); const b = T(hx0 + 3, hy); L.dot(b[0], b[1], '#e8c868'); L.dot(b[0] + 1, b[1], '#e8c868'); }
  if (fit == 'cape') { L(poly([[nx - 9 * wd, ny + 10], [nx - 7 * wd, ny + 1], [nx + 7 * wd, ny + 1], [nx + 9 * wd, ny + 9], [nx + 5, ny + 14], [nx - 5, ny + 15]]), c, { fold: .3 }); const b = T(nx + 3, ny + 4); for (const d of [[0, 0], [1, 0], [0, 1], [1, 1]]) L.dot(b[0] + d[0], b[1] + d[1], sg); }
  if (fit == 'drape') L(poly([[nx - 9, ny + 9], [nx - 7, ny + 1], [nx - 1, ny + 1], [nx - 3, ny + 10]]), '#e9e6e2');
  if (fit == 'collar') L(poly([[nx - 6, ny + 4], [nx - 5, ny - 4], [nx + 1, ny + 3], [nx + 7, ny - 3], [nx + 7, ny + 4], [nx + 2, ny + 7]]), sg);
  if (fit == 'scarf') { L(poly([[nx - 8, ny + 5], [nx - 6, ny - 1], [nx + 7, ny - 1], [nx + 8, ny + 4], [nx, ny + 7]]), sg, { fold: .6 }); L(`M${s([nx - 6, ny + 4])}Q${s([nx - 16 + ln, ny + 6])} ${s([nx - 19 - ln * .6, ny + 15])}`, sg, { w: sw(4.2) }); }
  if (fit == 'fur') { const m = '#cdbda8'; for (let i = -9; i <= 9; i += 3) L(`M${s([nx + i, ny + 2 + Math.abs(i) * .22])}l.1 .1`, m, { w: 5.4 }); }
  if (big) {
    L(`M${s([hx0 - 11.4 * wd + dx, cy - 2])}L${s([hx0 + .6, cy - 4])}`, sg, { w: 1.2, cap: 'butt', tone: 1 }); L(`M${s([hx0 + 5.2, cy - 6])}L${s([hx0 + 9.6 * wd + dx, cy - 3])}`, sg, { w: 1.2, cap: 'butt' });
    for (const k of [8, 12]) { const b = T(nx - 2.5, ny + k); L.dot(b[0], b[1], '#fff0c0'); L.dot(b[0], b[1] + 1, sg); }
  }
  if (['coat', 'fur', 'collar', 'worn', 'scarf', 'open', 'vest'].includes(fit)) { L(`M${s([hx0 - 6 * wd, hy - 3])}L${s([hx0 + 6.4 * wd, hy - 2])}`, '#4a2f26', { w: 2.4, cap: 'butt' }); const b = T(hx0 + 3, hy - 3); for (const [i, j, k] of [[0, 0, '#ffe9a8'], [1, 0, '#e8b84a'], [0, 1, '#e8b84a'], [1, 1, '#9a6a24']]) L.dot(b[0] + i, b[1] + j, k); }
  /* 머리 */
  L(`M${s([nx, ny + 2])}L${s([nx + 1, ny - 3])}`, sk, { w: 5, tone: 1 });
  if (l.clock) {
    L('M-9 -8Q-18 -18 -10 -20Q-6 -20 -4 -12ZM5 -11Q8 -21 13 -18Q18 -14 10 -7Z', '#e8472e', HR); L('M0 -13A13 13 0 1 1 -.1 -13Z', '#5a2226', HR); L('M1 -10.500A10.500 10.500 0 1 1 .9 -10.500Z', '#efe2c6', HR);
    for (let i = 0; i < 12; i++) L.dot(hd[0] + 1 + Math.sin(i / 6 * Math.PI) * 9.4, hd[1] - Math.cos(i / 6 * Math.PI) * 9.4, '#2a1418'); L('M1 0V-7M1 0L6 3', '#1a0e14', { ...HR, w: 1.7, flat: 1, tone: 0 }); L.dot(hd[0] + 1, hd[1], '#e03030');
  } else {
    const fm = L('M-7 -8Q-2 -12 8 -9Q12 -4 11 3Q10 8 5 10.500Q0 11 -4 7Q-8 2 -7 -8Z', sk, HR);
    if (h.f) L(h.f, l.hc, { ...HR, tr: [hd[0] - .6, hd[1] + 1.6, ln * .5, 1.12], clip: fm, flat: 1, tone: 0 }) && L('M-7 -8Q-2 -12 8 -9Q12 -4 11 3Q10 8 5 10.500Q0 11 -4 7Q-8 2 -7 -8Z', sk, { ...HR, ns: 1, tone: 2, clip: fm });
    if (!l.none) for (const [i, ex] of [[0, 1.500], [1, 8]]) {
      const X = Math.round(hd[0] + ex * 1.05), Y = Math.round(hd[1] + 1.5), col = hx(i && l.ec2 || l.ec || '#6b6f86');
      if (q.eye) { L.dot(X - 1, Y + 1, '#1a0e18'); L.dot(X, Y + 2, '#1a0e18'); L.dot(X + 1, Y + 1, '#1a0e18'); continue; }
      const low = l.e == 'sleepy' || l.e == 'flat' || l.e == 'droopy', top = low ? 1 : 0, wide = l.e == 'spark' || l.e == 'timid';
      for (let k = -1; k <= 1; k++) L.dot(X + k, Y + top - (wide ? 1 : 0), '#1a0e18'); for (let y = top + (wide ? 0 : 1); y <= 3; y++) { L.dot(X, Y + y, y == 3 ? mixc(col, [255, 255, 255], .3) : col); L.dot(X + 1, Y + y, y < 2 ? mixc(col, [10, 5, 20], .55) : col); L.dot(X - 1, Y + y, '#efe6e2'); } if (wide || l.e == 'gentle') L.dot(X, Y + 1, '#ffffff');
      if (l.e == 'angry' || l.e == 'sharp' || l.e == 'wary') { L.dot(X + (i ? 1 : -1), Y - 1, '#1a0e18'); if (l.e == 'angry') { L.dot(X + (i ? 2 : -2), Y - 2, '#1a0e18'); L.dot(X, Y - 1, '#1a0e18'); } }
    }
    const mx = Math.round(hd[0] + 6), my = Math.round(hd[1] + 7.500);
    if (!l.none && !l.mask) { if (l.m == 'grin' || l.m == 'open') { for (let k = 0; k < 3; k++) L.dot(mx - 1 + k, my, '#8e2a30'); L.dot(mx, my + 1, '#d8706a'); } else if (l.m == 'grit') for (let k = 0; k < 4; k++) L.dot(mx - 2 + k, my, k % 2 ? '#fff' : '#8a5a55'); else { L.dot(mx, my, '#8a4a48'); L.dot(mx - 1, my + (l.m == 'smile' ? -0 : 0), '#a8665e'); if (l.m == 'smile' || l.m == 'smirk') L.dot(mx + 1, my - 1, '#8a4a48'); } }
    if (l.blush) { L.dot(hd[0] - 1, hd[1] + 6.500, '#e89080'); L.dot(hd[0], hd[1] + 6.500, '#e89080'); L.dot(hd[0] + 10, hd[1] + 6, '#e89080'); }
    if (l.beard) for (let k = 0; k < 7; k++) L.dot(hd[0] - 2 + k * 1.500, hd[1] + 9 + (k % 2), mixc(hx(sk), hx(l.hc || '#5a3d2e'), .5));
    if (l.stache) for (let k = -2; k < 3; k++) L.dot(mx + k, my - 1, '#3a2a22');
    if (l.scar) for (let k = 0; k < 5; k++) L.dot(hd[0] + 9 + (k > 2 ? 1 : 0), hd[1] - 2 + k * 1.500, '#a03c38');
    if (l.plaster) { for (let k = 0; k < 3; k++) L.dot(hd[0] - 2 + k, hd[1] + 6, '#ecd6a4'); }
    if (l.mole) L.dot(hd[0] + 9, hd[1] + 6, '#2a1418');
    if (l.mask) L('M-6 5Q3 4.500 11 5Q10 10 5 11.500Q-1 12 -5 8Z', l.mask, HR);
    if (l.h == 'hood') L('M-7 -9Q4 -13 12 -6L11 0L8 -4L5 0L2 -4L-1 1L-3 -2L-5 4L-7 4Z', '#4a3a34', hs);
    if (h.f) L(h.f, l.hc, hs);
    if (l.glass) { const Y = Math.round(hd[1] + 1); for (const ex of [1.5, 8.5]) { const X = Math.round(hd[0] + ex); for (let a = -2; a <= 2; a++) L.dot(X + a, Y - 1, '#c8b070'); L.dot(X - 2, Y, '#c8b070'); L.dot(X + 2, Y, '#c8b070'); L.dot(X - 2, Y + 3, '#8a7848'); L.dot(X + 1, Y + 4, '#8a7848'); L.dot(X, Y + 4, '#8a7848'); L.dot(X - 1, Y + 4, '#8a7848'); } }
    if (l.cig) { for (let k = 0; k < 5; k++) L.dot(mx + 1 + k, my, '#f4ecdc'); L.dot(mx + 6, my, '#ff7a2a'); L.dot(mx + 7, my, '#ffd27a'); }
    if (l.streak) L('M3 -7Q-1 -2 1 6Q4 1 5 -6Z', l.streak, HR);
    if (l.aho) L('M0 -13Q-5 -22 5 -21Q1 -18 3 -13Z', l.hc, HR);
    if (l.h == 'part' && l.fit == 'jade') { L('M-8 -9L-16 -15', sg, { ...HR, w: 1.6 }); L('M-16 -15l.1 .1', sg, { ...HR, w: 4 }); }
    if (l.h == 'helm') L('M-14 1H15', '#23241a', { ...HR, w: 1.4, ns: 1 });
    if (l.wolf) { L('M-10 -6L-12 -20L-3 -12L6 -12L13 -20L13 -5L17 3L13 7L5 9L-6 8Z', '#d6cbb9', HR); L('M-10 -16L-9 -9L-6 -11ZM12 -16L11 -9L8 -11Z', '#7c1a22', { ...HR, ns: 1 }); for (const ex of [0, 8]) { for (let k = 0; k < 3; k++) L.dot(hd[0] + ex + k, hd[1], '#1a0e18'); L.dot(hd[0] + ex + 1, hd[1] + 1, '#ffcf4a'); L.dot(hd[0] + ex + 2, hd[1] + 1, '#ffcf4a'); } L('M13 4H18V7H14Z', '#1a0e18', { ...HR, flat: 1, tone: 1 }); L('M4 -10V-4M1 -9L2 -5M8 -9L7 -5', '#b01c28', { ...HR, w: 1.2, ns: 1, flat: 1 }); }
    if (l.mand) { L('M0 9Q-5 16 2 21Q2 15 5 11ZM11 8Q17 14 12 20Q11 14 8 11Z', '#9aa84a', HR); L('M-2 -14Q-8 -26 -16 -23M6 -14Q12 -26 20 -22', '#3b3d22', { ...HR, w: 1.6 }); }
    if (l.patch) { const X = Math.round(hd[0] + 1.6), Y = Math.round(hd[1] + 1.5); for (let b = -1; b < 4; b++) for (let a = -2; a < 3; a++) if (!((b == -1 || b == 3) && (a == -2 || a == 2))) L.dot(X + a, Y + b, a + b < 0 ? '#3a3440' : '#17121c'); for (let k = 0; k < 9; k++) L.dot(X - 3 - k * .8, Y - 1 - k * .7, '#17121c'); for (let k = 0; k < 7; k++) L.dot(X + 3 + k, Y - 2 - k * .8, '#17121c'); }
    if (l.mark) { for (const [a, b] of [[4, -5], [5, -4], [3, -4], [4, -3]]) L.dot(hd[0] + a, hd[1] + b, l.mark); }
    if (l.horn) L('M-7 -11L-12 -22L-19 -25M-12 -22L-9 -30M9 -11L14 -22L21 -25M14 -22L11 -30', l.horn, { ...HR, w: 2.4 });
    if (l.wreath) for (let k = 0; k < 9; k++) { const a = -2.9 + k * .34, X = hd[0] + 1 + Math.cos(a) * 12.5, Y = hd[1] - 2 + Math.sin(a) * 9.500; for (const [i, j] of [[0, 0], [1, 0], [0, 1], [-1, 0], [0, -1]]) L.dot(X + i, Y + j, i || j ? ['#e8a0b0', '#f4e2a0', '#9ac06a'][k % 3] : '#fff6dc'); }
    if (l.maid) { L('M-9 -10Q1 -17 11 -9L10 -12Q1 -21 -9 -14Z', '#f4f0ea', HR); }
    if (l.ribbon) { L('M-10 -11L-19 -17L-18 -7ZM-10 -11L-4 -19L-3 -11Z', l.ribbon, HR); }
    if (l.crown) L('M-9 -10L-11 -23L-5 -15L0 -27L5 -15L12 -23L10 -9Q1 -14 -9 -10Z', l.crown, HR);
    if (l.top) { L('M-8 -10L-9 -30H10L10 -10Z', l.top, HR); L('M-14 -9H16L12 -12H-10Z', l.top, HR); L('M-8 -14H10', sg, { ...HR, w: 2.4, cap: 'butt' }); }
    if (l.priest) { L('M-12 -5Q-13 -14 -9 -18L-8 -27Q1 -31 10 -27L11 -18Q14 -13 13 -5Q1 -10 -12 -5Z', l.priest, HR); L('M-10 -17Q1 -21 12 -17', '#e8dfc8', { ...HR, w: 2 }); L('M1 -29V-20', sg, { ...HR, w: 2 }); }
    if (l.beret) { L('M-14 -7Q-15 -19 0 -18Q15 -17 12 -8Q0 -13 -14 -7Z', l.beret, HR); }
    if (l.shade) { const Y = Math.round(hd[1] + 1), X = Math.round(hd[0]); for (let x = -3; x <= 11; x++) for (let y = 0; y < (x > 3 && x < 6 || x == -3 || x == 11 ? 1 : 3); y++) L.dot(X + x, Y + y, y == 1 && (x == 0 || x == 8) ? '#8a92a8' : '#14121a'); }
    if (l.band) { L('M-13 -7Q0 -13 13 -6', l.band, { ...HR, w: 3.4 }); L('M-12 -7L-21 -2M-12 -7L-19 4', l.band, { ...HR, w: 2.4 }); }
    if (l.orb) { L('M-15 -2Q-15 -18 1 -18Q17 -18 17 -1Q17 14 1 14Q-15 14 -15 -2Z', l.orb, { ...HR, fold: .05 }); L('M-13 2Q-6 -4 1 2Q9 7 15 1Q14 12 1 12Q-12 12 -13 2Z', l.orb2 || '#6a4a9a', { ...HR, ns: 1 }); L('M-9 -9Q-6 -14 0 -14', '#ffffff', { ...HR, w: 2, flat: 1, tone: 4 }); L.dot(hd[0] + 6, hd[1] - 6, '#ffffff'); L.dot(hd[0] + 3, hd[1] - 1, '#ffffff'); }
    if (l.gat) { L('M-21 -3L1 -21L23 -2Q2 -9 -21 -3Z', l.gat, HR); L('M1 -20L-8 -6M1 -20L1 -8M1 -20L11 -6', '#4a3a24', { ...HR, w: 1, flat: 1, tone: 1, ns: 1 }); if (l.gat2) L('M12 -11L23 -2L15 -3L17 -7Z', '#14060a', HR); }
    if (l.straw) { L('M-17 -5Q0 -12 19 -4L10 -8Q9 -19 0 -19Q-9 -18 -9 -8Z', '#d8b86a', HR); L('M-9 -9Q1 -13 10 -8', '#a02430', { ...HR, w: 2 }); }
    if (l.box) { L('M-13 -15L10 -17L15 -11L15 10L-8 13L-13 8Z', '#1c1a22', { ...HR, fold: .1 }); L('M-13 -15L10 -17L15 -11L-8 -9Z', '#3a3644', HR); L('M-5 -3H9V5H-5Z', '#c8322c', { ...HR, ns: 1 }); L('M-2 0H6M-2 2H6', '#f4e2d0', { ...HR, w: 1, flat: 1 }); }
    if (l.smile) { const Y = Math.round(hd[1] + 6); for (let k = 0; k < 9; k++) L.dot(hd[0] + k, Y + (k > 1 && k < 7 ? 1 : 0), '#8e2a30'); }
    if (l.drip) for (const [a, n] of [[-4, 7], [3, 10], [9, 6]]) for (let k = 0; k < n; k++) L.dot(hd[0] + a, hd[1] + 6 + k, l.drip);
    if (l.cap) { L('M-12 -4Q-14 -16 1 -16Q14 -15 12 -5Z', l.cap, HR); L('M-12 -5H12L17 -2H-10Z', '#17131c', HR); L.dot(hd[0] + 4, hd[1] - 11, '#ffe08a'); L.dot(hd[0] + 5, hd[1] - 11, sg); L.dot(hd[0] + 4, hd[1] - 10, sg); L.dot(hd[0] + 5, hd[1] - 10, sg); }
  }
  /* 앞팔과 무기 */
  const mid = [(sh2[0] + q.h[1][0]) / 2 + (q.up ? 4 : 2), (sh2[1] + q.h[1][1]) / 2 + (q.up ? 6 : 3)];
  if (!q.up) weap();
  if (l.w == 'fist' || l.w == 'claw2') { const [x, y] = T(...q.h[0]); for (const [p, col, w] of WPX[l.w]) L(p, col == 'S' ? steel : col, { w, tr: [x, y, q.wa + 30, 1] }); }
  limb(sh2, q.h[1], mid, l.w == 'claw' ? '#6d7a34' : sleeve, 6 * wd); if (fit == 'haori') limb([(sh2[0] + q.h[1][0]) / 2, (sh2[1] + q.h[1][1]) / 2], [q.h[1][0] - 1, q.h[1][1] - 1], mid, c, 8.500);
  if (fit != 'cape' && fit != 'drape') { const a = [(sh2[0] * .55 + q.h[1][0] * .45) + 1, (sh2[1] * .55 + q.h[1][1] * .45) + 1]; L(`M${s([a[0] - 2.500, a[1]])}L${s([a[0] + 2.500, a[1] + .5])}`, sg, { w: 2.6, cap: 'butt' }); }
  if (l.w != 'claw' && fit != 'haori') { const a = [sh2[0] * .16 + q.h[1][0] * .84, sh2[1] * .16 + q.h[1][1] * .84]; L(`M${s([a[0] - 1.6, a[1] - 1])}L${s([a[0] + 1.6, a[1] + 1])}`, '#efe8dc', { w: 2, cap: 'butt' }); }
  if (l.w != 'fist' && l.w != 'claw2') L(`M${s(q.h[1])}l.1 .1`, sk, { w: 4.800 });
  if (l.shield) { const [x, y] = T(q.h[0][0] - 1, q.h[0][1] - 4); L('M-8 -9Q0 -12 8 -9Q9 5 0 13Q-9 5 -8 -9Z', sg, { tr: [x, y, 0, 1] }); L('M-5 -6Q0 -8 5 -6Q5 3 0 8Q-5 3 -5 -6Z', '#e6dfd6', { tr: [x, y, 0, 1] }); L('M0 -6V6M-4 -1H4', '#2a2430', { tr: [x, y, 0, 1], w: 1.6, flat: 1 }); }
  if (l.crack) { let y = hd[1] - 9, x = hd[0] + 4; for (let k = 0; k < 46; k++) { x += [-1, 0, 1, 0, 1, -1, -1][k % 7]; L.dot(x, y + k, '#e6fbff'); if (k % 11 == 5) for (let j = 1; j < 5; j++) L.dot(x + (k % 2 ? j : -j), y + k - j, '#9fe4f5'); } }
});
/* 환상체 */
Px.beast = (k, pose) => Px.make(150, 150, L => {
  const up = pose == 'idle1' ? 1 : 0, lu = pose == 'hit' ? -10 : pose == 'wind' ? 6 : pose == 'hurt' ? 5 : 0, tr = [18 + lu, 14 + up, pose == 'hit' ? -6 : pose == 'hurt' ? 5 : 0, .62], o = { tr };
  const P = (p, c, x = {}) => L(p, c, { ...o, ...x }), leg = (d, c) => L(d, c, { tr: [18, 14, 0, .62], w: 9 });
  if (k == 'larva') { const t = { tr: [22 + lu, 14 + up, 0, .62] }; L('M40 200Q22 160 54 140Q58 100 98 104Q112 70 146 90Q180 112 160 152Q176 186 146 200Z', '#c79a3a', { ...t, fold: .3 }); L('M56 142Q82 152 84 200M98 106Q124 126 118 200', '#6b4a1c', { ...t, w: 4 }); L('M118 104Q142 88 162 116Q158 142 134 140Q114 130 118 104Z', '#5a1c22', t); L('M124 110L132 120L138 108L146 120L152 112M126 132L134 124L142 134L150 126', '#fff3d8', { ...t, w: 4, flat: 1, tone: 4 }); return; }
  if (k == 'apple') {
    leg('M60 170Q20 190 8 212M80 184Q60 200 54 216M130 182Q150 200 146 216M146 166Q186 186 194 212M104 190Q100 204 108 216', '#5e3a26');
    P('M100 28Q72 -2 38 16Q0 42 18 114Q34 196 78 200Q92 202 100 194Q108 202 122 200Q166 196 182 114Q200 42 162 16Q128 -2 100 28Z', '#e0a02a', { fold: .12 }); P('M100 28Q72 -2 38 16Q0 42 18 114Q34 196 78 200Q44 140 56 70Q70 34 100 28Z', '#a8621c', { ns: 1, fold: .2 }); P('M148 30Q172 46 168 84', '#fff0b0', { w: 7, ns: 1, tone: 4, flat: 1 });
    P('M98 30Q92 -4 112 -18', '#5b3c28', { w: 9 }); P('M112 -4Q148 -26 174 -4Q148 18 112 -4Z', '#7c9a3c');
    for (const [x, y] of [[50, 74], [124, 66], [94, 52]]) { P(`M${x - 16} ${y}Q${x} ${y - 14} ${x + 16} ${y}Q${x} ${y + 12} ${x - 16} ${y}Z`, '#fff6dc'); P(`M${x + 2} ${y}l.1 .1`, '#c0262d', { w: 9 }); P(`M${x + 2} ${y}l.1 .1`, '#120810', { w: 4, flat: 1, tone: 0 }); }
    P('M50 118Q100 92 152 116Q146 178 102 182Q58 180 50 118Z', '#4a0d16'); P('M56 122L66 144L78 120L90 148L102 118L114 148L126 120L138 144L148 120M66 166L78 150L92 174L106 152L120 172L134 152', '#fff3d8', { w: 5, flat: 1, tone: 4, ns: 1 }); return;
  }
  if (k == 'calendar') {
    leg('M56 170L30 192L36 216M84 182L74 200L80 218M118 182L128 200L122 218M146 170L170 192L166 216', '#6d5a4a'); P('M34 14L166 4L174 176L26 180Z', '#4a3a34'); P('M40 4L160 -6L168 168L32 172Z', '#d6c6a6', { fold: .02 }); P('M40 4L160 -6L162 30L38 38Z', '#a02430');
    for (let y = 0; y < 4; y++) for (let x = 0; x < 5; x++) if (!(y == 2 && x == 2 || y == 1 && x == 3)) P(`M${56 + x * 21} ${58 + y * 26}l9 9m0 -9l-9 9`, '#7a5a48', { w: 3, flat: 1, tone: 1, ns: 1 });
    P('M66 112Q98 78 134 112Q98 144 66 112Z', '#fff3dc'); P('M100 112l.1 .1', '#d23020', { w: 26 }); P('M100 112l.1 .1', '#140810', { w: 11, flat: 1, tone: 0 }); P('M160 176Q190 130 162 96Q196 112 200 150Q208 134 204 120Q226 170 186 196Z', '#ff7a2e'); P('M172 178Q186 152 176 132Q200 156 186 186Z', '#ffd86a', { ns: 1 }); P('M60 -10V8M100 -12V6M140 -16V2', '#241a1c', { w: 6 }); return;
  }
  if (k == 'clock') {
    leg('M80 160L62 216M120 160L138 216', '#5a3428'); P('M20 80Q-10 130 14 176M180 80Q210 130 186 176', '#8a5a2a', { w: 13 }); P('M100 -24A92 92 0 1 1 99.900 -24Z', '#8f6230'); P('M100 -10A78 78 0 1 1 99.900 -10Z', '#e6d6b4'); P('M100 -10A78 78 0 0 0 100 146A100 100 0 0 1 100 -10Z', '#b39c78', { ns: 1 });
    for (let i = 0; i < 13; i++) { const a = i / 13 * 6.2832; P(`M${100 + Math.sin(a) * 68} ${68 - Math.cos(a) * 68}L${100 + Math.sin(a) * 56} ${68 - Math.cos(a) * 56}`, i == 12 ? '#d23020' : '#2a1a1c', { w: i == 12 ? 8 : 5, flat: 1, tone: 1, ns: 1 }); }
    P('M58 56Q76 38 94 56Q76 72 58 56ZM106 56Q124 38 142 56Q124 72 106 56Z', '#fff'); P('M78 56l.1 .1M126 56l.1 .1', '#d23020', { w: 11 }); P('M62 92Q100 146 138 92Q100 112 62 92Z', '#4a0d16'); P('M100 68L100 12M100 68L144 40', '#1a0e14', { w: 6, flat: 1, tone: 0 }); P('M100 68l.1 .1', '#d23020', { w: 14 }); P('M84 -30H118L112 -42H90Z', '#c0262d'); }
});
const cache = new Map(), beasts = ['larva', 'apple', 'calendar', 'clock'];
Px.get = (l, pose = 'idle0') => { const k = pose + JSON.stringify(l); let c = cache.get(k); if (!c) { c = l.art ? Px.beast(l.art, pose) : Px.human(l, POSE[pose] ? pose : 'idle0'); cache.set(k, c); if (cache.size > 900) cache.delete(cache.keys().next().value); } return c; };
/* 발 위치와 크기: 화면에 놓을 때 기준점 */
Px.foot = l => l.art ? [80, 148] : [46 + Px.OX, 91 + Px.OY];
const urls = new Map(), url = (k, f) => { if (!urls.has(k)) urls.set(k, f().toDataURL()); return urls.get(k); };
Px.crop = (c, x, y, w, h) => { const o = document.createElement('canvas'); o.width = w; o.height = h; o.getContext('2d').drawImage(c, -x, -y); return o; };
Px.trim = c => { const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let a = c.width, b = 0, e = c.height, f = 0; for (let k = 3; k < d.length; k += 4) if (d[k]) { const i = (k >> 2) % c.width, j = ((k >> 2) / c.width) | 0; a = Math.min(a, i); b = Math.max(b, i); e = Math.min(e, j); f = Math.max(f, j); } return Px.crop(c, a, e, b - a + 1, f - e + 1); };
const trims = new Map(); A.svg = (l, cls = '') => { const k = JSON.stringify(l); if (!trims.has(k)) { const c = Px.trim(Px.get(l)); trims.set(k, [c.toDataURL(), c.width]); if (trims.size > 200) trims.delete(trims.keys().next().value); } const [u, w] = trims.get(k); return `<img class="fig px ${cls}" alt="" style="--iw:${w}" src="${u}">`; };
A.bust = (l, cls = '') => { const z = l.z || 1; return `<img class="bust px ${cls}" alt="" src="${url('b' + JSON.stringify(l), () => l.art ? Px.get(l) : Px.crop(Px.get(l), Px.OX + 25, Math.round(90 + Px.OY - 62 * z - 14), 46, 44))}">`; };
