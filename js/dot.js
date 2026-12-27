/* 도트 변환기: 큰 그림을 벡터로 먼저 그리고(1칸 = R배), 격자마다 가장 많이 차지한 색을 뽑아 픽셀로 내린다.
   얇은 선과 밝은 점은 가중치로 살리고, 눈은 내린 뒤 격자에 맞춰 다시 찍는다. 좌표: 발이 (0,0), 위가 음수, 키 약 104 */
const Dot = {};
{
const busts = new Map();
const R = 4, W0 = 274.4, H0 = 274.4, FX = 131.6, FY = 218.4;
const mixh = (a, b, t) => '#' + mixc(hx(a), hx(b), t).map(v => clamp(v, 0, 255).toString(16).padStart(2, '0')).join('');
const lum = c => { const [r, g, b] = hx(c); return r * .3 + g * .59 + b * .11; };
const rc = new Map();
/* 색 단계: 외곽, 그늘, 바탕, 밝은 면, 빛 */
const ramp = c => { let r = rc.get(c); if (!r) { const d = lum(c) < 72, w = lum(c) > 190; r = [mixh(c, '#0b0714', d ? .72 : .74), mixh(c, w ? '#8a7f9c' : '#1a0c28', d ? .42 : w ? .42 : .38), c, mixh(c, d ? '#7f86a8' : '#fff0d2', d ? .28 : .32), mixh(c, d ? '#c3cae0' : '#fffdf2', d ? .52 : .66)]; rc.set(c, r); } return r; };
Dot.ramp = ramp; Dot.mix = mixh;
let cv, g;
const xf = (p, tr) => { const s = typeof p == 'string' ? new Path2D(p) : p; if (!tr) return s; const m = new DOMMatrix().translate(tr[0], tr[1]).rotate(tr[2] || 0).scale(tr[3] || 1, tr[4] || tr[3] || 1), q = new Path2D(); q.addPath(s, m); return q; };
const mv = (q, x, y) => { const p = new Path2D(); p.addPath(q, new DOMMatrix().translate(x, y)); return p; };
const ring = (q, x, y, c) => { const p = new Path2D('M-400 -400H400V400H-400Z'); p.addPath(mv(q, x, y)); g.fillStyle = c; g.fill(p, 'evenodd'); };
/* 덩어리 하나: 왼쪽 아래 그늘, 오른쪽 위 빛, 둘레 선 */
const S = (p, c, o = {}) => {
  const r = Array.isArray(c) ? c : ramp(c), q = xf(p, o.tr), sh = o.sh ?? 3.4, hl = o.hl ?? 1.7;
  if (o.in) { g.save(); g.clip(o.in); }
  g.fillStyle = r[o.b ?? 2]; g.fill(q); g.save(); g.clip(q);
  if (sh) ring(q, sh, -sh * .45, r[Math.max(0, (o.b ?? 2) - 1)]);
  if (hl) ring(q, -hl, hl * .8, r[Math.min(4, (o.b ?? 2) + 1)]);
  if (o.d) o.d(r);
  g.restore(); if (o.l !== 0) { g.strokeStyle = o.lc || r[0]; g.lineWidth = o.l || 1.3; g.lineJoin = 'round'; g.stroke(q); }
  if (o.in) g.restore(); return q;
};
const line = (p, c, w = 1.4, tr) => { g.strokeStyle = c; g.lineWidth = w; g.lineCap = 'butt'; g.lineJoin = 'round'; g.stroke(xf(p, tr)); };
/* 굵기가 변하는 가지: 팔다리와 머리카락 */
const tube = (a, m, b, wf, n = 12) => { const L = [], Q = []; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t, x = u * u * a[0] + 2 * u * t * m[0] + t * t * b[0], y = u * u * a[1] + 2 * u * t * m[1] + t * t * b[1]; let dx = 2 * u * (m[0] - a[0]) + 2 * t * (b[0] - m[0]), dy = 2 * u * (m[1] - a[1]) + 2 * t * (b[1] - m[1]); const k = Math.hypot(dx, dy) || 1, w = wf(t); dx /= k; dy /= k; L.push([x - dy * w, y + dx * w]); Q.push([x + dy * w, y - dx * w]); } const p = new Path2D(); [...L, ...Q.reverse()].forEach((v, i) => i ? p.lineTo(v[0], v[1]) : p.moveTo(v[0], v[1])); p.closePath(); return p; };
const poly = a => { const p = new Path2D(); a.forEach((v, i) => i ? p.lineTo(v[0], v[1]) : p.moveTo(v[0], v[1])); p.closePath(); return p; };
const qp = (a, m, b, t) => { const u = 1 - t; return [u * u * a[0] + 2 * u * t * m[0] + t * t * b[0], u * u * a[1] + 2 * u * t * m[1] + t * t * b[1]]; };
const rn = n => { const x = Math.sin(n * 91.7 + 3.1) * 43758.5; return x - Math.floor(x); };

/* ── 머리카락 ── 머리 중심 (0,0), 반지름 약 21. len=뒷머리 끝, n=가닥 수, sp=퍼짐, wv=물결, bang=[뿌리x, 끝x, 끝y, 굵기, 휨] */
const FULL = [[-9, -14, 3, 5, -1], [-5, -8, 5, 5, -1], [0, -1, 3.500, 5, 0], [5, 6, 5.500, 5, 1], [10, 13, 3.500, 5, 1], [13, 19, 4, 4, 1]];
const HS = {
  side: { len: 17, n: 6, bang: [[-8, -15, 7, 5, -2], [-4, -9, 6, 5, -2], [1, -3, 5, 5.500, -2], [5, 5, 7, 5.500, -1], [9, 12, 5, 5, 1], [12, 18, 7, 4, 2]], sl: 12, sr: 8, tuft: 2 },
  bob: { len: 17, n: 7, sp: 1.1, bang: [[-7, -14, 3, 5, -1], [-3, -8, 5, 5, -1], [2, 0, 3, 5, 0], [6, 7, 5, 5, 1], [10, 14, 3, 5, 1]], sl: 17, sr: 15, tuft: 1 },
  short: { len: 15, n: 7, sp: 1.2, bang: FULL, sl: 14, sr: 13, flick: 1 },
  long: { len: 52, n: 8, bang: [[-9, -14, 5, 4.500, 0], [-5, -8, 5, 4.500, 0], [-1, -2, 5, 4.500, 0], [4, 4, 5, 4.500, 0], [8, 10, 5, 4.500, 0], [12, 16, 5, 4.500, 0]], sl: 30, sr: 26 },
  wave: { len: 50, n: 9, sp: 1.5, wv: 5, bang: [[-6, -14, 3, 5.500, -2], [-2, -7, 5, 5, -2], [3, 1, 2, 5, -1], [7, 9, 5, 5, 1], [11, 17, 4, 5, 2]], sl: 28, sr: 26 },
  sweep: { len: 48, n: 9, sp: 1.5, wv: 3, bang: [[4, -15, 9, 6, -9], [4, -9, 3, 5, -7], [5, 19, 8, 6, 9], [5, 14, 1, 5, 7]], sl: 32, sr: 30 },
  sweep2: { len: 14, n: 6, bang: [[7, -14, 6, 6, -8], [7, -7, 4, 6, -7], [8, 1, 3, 5, -4], [8, 18, 6, 6, 7]], sl: 12, sr: 9, tuft: 1 },
  part: { len: 54, n: 8, bang: [[3, -14, 9, 6, -8], [3, -8, 4, 5, -6], [4, 1, 1, 4, -2], [4, 19, 10, 6, 8], [5, 13, 3, 5, 6]], sl: 34, sr: 30 },
  pony: { len: 6, n: 4, bang: FULL, sl: 12, sr: 9, tail: [-14, -12, -34, 22, 9] },
  messy: { len: 13, n: 7, sp: 1.3, bang: [[-9, -17, 5, 5, -2], [-5, -9, 8, 5, -1], [-1, -4, 3, 5, -1], [4, 5, 8, 5.500, 0], [8, 12, 4, 5, 1], [12, 20, 7, 5, 2]], sl: 9, sr: 7, tuft: 6, spike: 1 },
  soft: { len: 10, n: 6, sp: 1.2, bang: [[-9, -16, 3, 5.500, -2], [-5, -9, 6, 5.500, -2], [0, -2, 3, 5.500, -1], [5, 6, 6, 5.500, 1], [9, 13, 3, 5.500, 1], [12, 19, 4, 5, 2]], sl: 8, sr: 7, tuft: 3 },
  crop: { len: 0, n: 0, thin: 1, ear: 1, bang: [[6, -14, 2, 4.500, -6], [6, -9, -2, 5, -5], [6, -3, 1, 4.800, -3], [6, 3, -2.500, 4.500, -1], [7, 9, 1, 4.500, 1], [8, 17, 0, 4.500, 5]], sl: 3, sr: 1, tuft: 4 },
  slick: { len: 6, n: 4, thin: 1, ear: 1, bang: [[6, -13, 4, 5.500, -8], [6, -7, -2, 5, -6], [7, 18, 5, 5, 7], [7, 12, -2, 4.500, 5]], sl: 8, sr: 6, bun: [-17, 6, 7] },
  shag: { len: 24, n: 7, sp: 1.2, bang: [[2, -14, 8, 6, -6], [1, -8, 6, 5, -4], [3, -1, 4, 4.500, -2], [5, 8, 6, 5, 2], [7, 18, 8, 5.500, 5]], sl: 19, sr: 15, tuft: 3 },
  twin: { len: 6, n: 4, bang: FULL, sl: 10, sr: 9, tail: [-15, -10, -27, 40, 7.500], tail2: [17, -10, 28, 36, 7] },
  braid: { len: 8, n: 4, bang: FULL, sl: 13, sr: 10, braid: [-13, 8, 46] },
  lpony: { len: 6, n: 4, bang: FULL, sl: 18, sr: 12, tail: [-13, -17, -34, 48, 9] },
  hime: { len: 54, n: 8, bang: [[-9, -13, 4, 4.500, 0], [-5, -8, 4, 4.500, 0], [-1, -2, 4, 4.500, 0], [4, 4, 4, 4.500, 0], [8, 10, 4, 4.500, 0], [12, 16, 4, 4.500, 0]], sl: 22, sr: 20, blunt: 1 },
  sleek: { len: 6, n: 4, thin: 1, ear: 1, bang: [[8, -14, -1, 6, -9], [8, -6, -7, 6, -7], [9, 18, 0, 5, 6]], sl: 5, sr: 3 },
  bun: { len: 6, n: 4, bang: [[3, -14, 6, 6, -7], [3, -7, 1, 5, -5], [4, 19, 6, 5.500, 7], [5, 12, 0, 5, 5]], sl: 12, sr: 9, bun: [-9, -21, 8.500] },
  hood: { none: 1 }, helm: { none: 1 }, none: { none: 1 }
};
Dot.HS = HS;
const lock = (a, m, b, w, r, o = {}) => {
  const p = tube(a, m, b, t => w * (o.root ?? .8) * (1 - t * .1) * Math.pow(1 - t, o.blunt ? .16 : .55) * (1 + .5 * t));
  S(p, r, { b: o.b ?? 2, sh: w * .55, hl: w * .28, l: 1.1, d: q => { if (o.hi) { const h0 = qp(a, m, b, o.hi), h1 = qp(a, m, b, o.hi + .16); line(`M${h0[0] + w * .2} ${h0[1]}L${h1[0] + w * .2} ${h1[1]}`, q[4], w * .5); } if (w > 4.500) { const s0 = qp(a, m, b, .35), s1 = qp(a, m, b, .85); line(`M${s0[0] - w * .25} ${s0[1]}L${s1[0] - w * .1} ${s1[1]}`, q[1], 1); } } });
};
const HT = f => { g.save(); g.translate(f.x, f.y); g.rotate(f.a * Math.PI / 180); g.scale(f.s, f.s); };
const hairBack = (l, f) => {
  const h = HS[l.h] || HS.none; if (h.none) return; const r = ramp(l.hc); HT(f);
  const tl = (t, k) => { const [x, y, ex, ey, w] = t, d = Math.sign(ex); for (const [i, j] of [[-.35, 1], [.4, 1], [0, 2]]) lock([x, y], [x + d * 18, y - 4 + i * 6], [ex + i * 8 - f.lag * .5, ey + i * 7], w * .72, r, { b: j, root: .6, hi: j == 2 ? .3 : 0 }); S(`M${x - 3} ${y - 3}h6v6h-6Z`, l.ribbon || l.sg || '#a02030', { sh: 1 }); };
  if (h.tail) tl(h.tail); if (h.tail2) tl(h.tail2);
  if (h.braid) { const [x, y, e] = h.braid; for (let i = 0; i < 6; i++) { const k = i / 6, Y = y + (e - y) * k, X = x - 5 - k * 5 - f.lag * k * .4; S(`M-6 -4Q0 -7 6 -4Q6 4 0 7Q-6 4 -6 -4Z`, r, { tr: [X, Y, i % 2 ? 18 : -18, 1 - k * .3], sh: 2, hl: 1.5 }); } }
  if (h.bun) S(`M${-h.bun[2]} 0A${h.bun[2]} ${h.bun[2]} 0 1 1 ${h.bun[2]} 0A${h.bun[2]} ${h.bun[2]} 0 1 1 ${-h.bun[2]} 0Z`, r, { tr: [h.bun[0], h.bun[1], 0, 1], d: q => { line(`M${h.bun[0] - 5} ${h.bun[1] + 2}Q${h.bun[0]} ${h.bun[1] - 6} ${h.bun[0] + 6} ${h.bun[1] - 1}`, q[1], 1.2); } });
  S(h.thin ? 'M-20 -2Q-20 9 -13 12L6 10L16 -2Z' : 'M-21 0Q-22 14 -15 16L14 14Q20 10 19 0Z', r, { b: 1, l: h.thin ? 1.2 : 0, hl: 0 });
  if (l.tip) S('M-19 34L-17 46Q-4 54 14 46L18 34Q0 40 -19 34Z', l.tip, { b: 1 });
  const n = h.n; for (let i = 0; i < n; i++) { const k = n > 1 ? i / (n - 1) * 2 - 1 : 0, e = h.len * (1 - Math.abs(k) * .12 + (rn(i + 2) - .5) * .16), sp = h.sp || 1, x0 = k * 15 - 1, x1 = k * 17 * sp - 2 - f.lag * h.len / 60; lock([x0, -8], [k * 19 * sp + (h.wv || 0) * (i % 2 ? 1.6 : -1.6), e * .45], [x1 + (h.wv || 0) * (i % 2 ? -1 : 1), e], h.len > 30 ? 5.200 : 4.800, r, { b: 1, blunt: h.blunt, root: 1 });
    if (h.wv && h.len > 30) lock([k * 17 * sp, e * .35], [k * 24 * sp + (i % 2 ? 4 : -4), e * .7], [x1 + (i % 2 ? 6 : -6), e * .92], 3.600, r, { b: i % 2 ? 2 : 1, root: .5, hi: .4 }); }
  g.restore();
};
const hairFront = (l, f) => {
  const h = HS[l.h] || HS.none; if (h.none) return; const r = ramp(l.hc); HT(f);
  const fl = f.lag * .12;
  if (h.ear) S('M-16 1Q-18 9 -12.500 10L-10 2Z', l.sk || '#f6dcc8', { sh: 1.5, hl: 0, l: 1 });
  /* 옆머리 */
  if (h.sl > 4) { lock([-15, -10], [-20 - (h.wv || 0), h.sl * .4], [-15 - (h.flick ? 5 : 0) - fl * 2 - (h.wv || 0), h.sl], 4.600, r, { root: 1, blunt: h.blunt, hi: .3 }); if (h.sl > 9) lock([-12, -10], [-14, h.sl * .4], [-11.500 - fl, h.sl * .86], 3.400, r, { root: 1, blunt: h.blunt }); }
  if (h.sr > 4) lock([17, -8], [21 + (h.wv || 0), h.sr * .4], [18 + (h.flick ? 4 : 0) + (h.wv || 0) - fl, h.sr], 3.600, r, { root: 1, blunt: h.blunt, hi: .35 });
  /* 정수리 */
  const top = h.spike ? 'M-20 3L-25 -3L-20 -7L-25 -14L-17 -15L-17 -23L-9 -20L-4 -28L2 -22L10 -27L12 -19L20 -19L18 -11L24 -6L19 -2L20 3L8 -6L-8 -6Z' : 'M-20 4Q-24 -9 -15 -17Q-7 -23 2 -22.500Q13 -22 18 -14Q22 -7 20 4L8 -6L-8 -6Z';
  S(top, r, { sh: 5, hl: 2.4, d: q => { for (let i = 0; i < 9; i++) { const x = -17 + i * 4.200, k = x / 20; line(`M${2 + k * 4} -23Q${x * .8} -14 ${x} -2`, i % 2 ? q[1] : q[3], i % 2 ? 1.1 : .9); } for (let i = 0; i < 8; i++) { const x = -14 + i * 4.300, y = -12 + (x - 3) * (x - 3) * .018; if (rn(i + 7) > .18) line(`M${x} ${y - 1.600}l${1 + rn(i) * 1.5} ${1.800 + rn(i + 1) * 2.2}`, q[4], 1.900); } } });
  for (let i = 0; i < (h.tuft || 0); i++) { const k = (i + .5) / h.tuft * 2 - 1; lock([k * 10 + 1, -19], [k * 15, -24], [k * 21 + (i % 2 ? 3 : -2), -24 + Math.abs(k) * 8], 2.800, r, { root: .9 }); }
  /* 앞머리 */
  const B = h.bang.map((b, i) => [b, i]).sort((a, b) => Math.abs(b[0][1] - 3) - Math.abs(a[0][1] - 3));
  for (const [[x0, x1, y1, w, c], i] of B) lock([x0, -17], [(x0 + x1) / 2 + c, -10], [x1 - fl, y1 - 1], w, i == 1 && l.streak ? ramp(l.streak) : r, { root: 1.05, blunt: h.blunt, hi: .34 });
  if (l.aho) lock([0, -20], [-13, -33], [9, -33], 2.600, r, { root: .7 });
  g.restore();
};

/* ── 얼굴 ── */
const face = (l, f) => { const sk = l.sk || '#f6dcc8'; HT(f);
  if ((HS[l.h] || HS.none).none) { S('M-17 2Q-20 -21 1 -22Q21 -22 19 2L15 10L-12 10Z', sk, { sh: 5, hl: 2.6, l: 1.2 }); if (l.h == 'hood') S('M-20 24Q-26 -24 2 -25Q24 -25 21 6L16 24Z', mixh(l.hc, '#0a0610', .62), { sh: 0, hl: 0 }); }
  S('M-14 -10Q2 -16 18 -9Q20 2 17.500 9Q13 17.500 6 18.500Q-3 17 -9 10Q-15 3 -14 -10Z', sk, { sh: 4, hl: 0, l: 1, d: q => { g.fillStyle = q[1]; { const u = (HS[l.h] || HS.none), k = u.none ? (l.h == 'hood' ? -2 : -30) : u.thin ? -4.500 : 0; g.fill(new Path2D(`M-20 -40H24V${k - 1}Q18 ${k + 2.5} 14 ${k + .5}Q8 ${k + 3.5} 3 ${k + .8}Q-3 ${k + 4} -8 ${k + 1.5}Q-12 ${k + 5} -20 ${k + 3}Z`)); } if (l.blush) { g.fillStyle = mixh(sk, '#e0605a', .42); g.fillRect(-7, 9, 5, 3); g.fillRect(14, 9, 4, 3); } } });
  g.restore(); };
/* 격자에 눈과 입 찍기 */
const eyes = (P, l, f, c, q) => {
  const at = (x, y) => { const a = f.a * Math.PI / 180, X = x * f.s, Y = y * f.s; return [Math.round((f.x + X * Math.cos(a) - Y * Math.sin(a) + FX) / c), Math.round((f.y + X * Math.sin(a) + Y * Math.cos(a) + FY) / c)]; };
  const big = c < 1.7, sk = ramp(l.sk || '#f6dcc8'), lash = '#120a16', low = ['sleepy', 'flat', 'droopy', 'blank'].includes(l.e), wide = l.e == 'spark' || l.e == 'timid', sharp = ['angry', 'sharp', 'wary', 'cool'].includes(l.e);
  const [mx, my] = at(7, 14);
  for (const i of [0, 1]) {
    const [X, Y] = at(i ? 12.500 : -1.500, 4.500), col = i && l.ec2 || l.ec || '#6b6f86', hi = mixh(col, '#ffffff', .5), dk = mixh(col, '#120a20', .5), w = big ? (i ? 4 : 5) : 3, x0 = X - (w >> 1), eh = big ? (wide ? 5 : low ? 3 : 4) : wide ? 3 : 2;
    if (q.eye) { for (let k = 0; k < w; k++) P(x0 + k, Y + 2 + (k && k < w - 1 ? 1 : 0), lash); continue; }
    /* 속눈썹 막대 */
    for (let k = 0; k < w; k++) P(x0 + k, Y, lash); if (big && !low) P(i ? x0 + w - 1 : x0, Y + 1, lash); if (!big && !i) P(x0 - 1, Y, lash);
    if (sharp && big) P(i ? x0 + w : x0 - 1, Y - 1, lash);
    for (let y = 1; y <= eh; y++) for (let k = 0; k < w; k++) {
      const e = big ? (i ? k == 0 || k == w - 1 : k == 0 || k == w - 1) : k == (i ? 2 : 0); let v = e ? (y == 1 && big ? 0 : '#eee6ea') : y == 1 ? dk : y == eh ? hi : col; if (big && !(i ? k == w - 1 : k == 0) && e && y == eh) v = sk[1]; if (big && y == 1 && (i ? k == w - 1 : k == 0)) v = lash; if (v) P(x0 + k, Y + y, v); }
    if (l.e != 'blank' && l.e != 'flat') P(x0 + 1, Y + 1 + (big && !low ? 1 : 0), '#ffffff');
    if (l.e == 'angry') { P(x0 + (i ? 1 : w - 2), Y - 2, sk[0]); P(x0 + (i ? 2 : w - 3), Y - 2, sk[0]); if (big) P(x0 + (i ? 3 : 1), Y - 3, sk[0]); }
  }
  if (l.mask) return; const lip = mixh(l.sk || '#f6dcc8', '#7a2430', .72);
  if (l.m == 'grin' || l.m == 'open') { for (let k = -1; k < (big ? 3 : 2); k++) P(mx + k, my, '#6a1a26'); P(mx, my + 1, l.m == 'grin' ? '#fff4ee' : '#c85a5a'); if (big) P(mx + 1, my + 1, l.m == 'grin' ? '#fff4ee' : '#c85a5a'); }
  else if (l.m == 'grit') for (let k = -1; k < 3; k++) P(mx + k, my, k % 2 ? '#fff4ee' : lip);
  else { P(mx, my, lip); if (big || l.m != 'dot') P(mx + 1, my, lip); if (l.m == 'smile' || l.m == 'smirk') P(mx + 2, my - 1, lip); if (l.m == 'smile' && big) P(mx - 1, my - 1, lip); }
  if (l.cig) { for (let k = 0; k < (big ? 4 : 3); k++) P(mx + 2 + k, my, '#f4ecdc'); P(mx + (big ? 6 : 5), my, '#ff7a2a'); }
  if (l.scar) { const [a, b] = at(16, 0); for (let k = 0; k < (big ? 6 : 4); k++) P(a + (k > 2 ? 1 : 0), b + k, '#b04a48'); }
  if (l.plaster) { const [a, b] = at(4, 9); P(a, b, '#ecd6a4'); P(a + 1, b, '#ecd6a4'); P(a + 2, b, '#cdb07c'); }
  if (l.mole) { const [a, b] = at(14, 12); P(a, b, '#4a2024'); }
  if (l.glass) for (const i of [0, 1]) { const [X, Y] = at(i ? 12.500 : -1.500, 4.500), w = big ? 6 : 4, h = big ? 6 : 4, x0 = X - (w >> 1); for (let k = 0; k < w; k++) { P(x0 + k, Y - 1, '#1a1418'); P(x0 + k, Y + h - 1, '#4a4048'); } for (let k = 0; k < h - 1; k++) { P(x0 - (big ? 0 : 0), Y + k, '#2a2228'); P(x0 + w - 1, Y + k, '#2a2228'); } if (!i) for (let k = 0; k < (big ? 4 : 2); k++) P(x0 + w + k, Y, '#1a1418'); }
  if (l.shade) for (const i of [0, 1]) { const [X, Y] = at(i ? 12.500 : -1.500, 5), w = big ? 6 : 4, x0 = X - (w >> 1); for (let y = 0; y < (big ? 4 : 3); y++) for (let k = 0; k < w; k++) P(x0 + k, Y + y, y == 1 && k == w - 2 ? '#8a92a8' : '#121018'); if (!i) for (let k = 0; k < 3; k++) P(x0 + w + k, Y, '#121018'); }
  if (l.patch) { const [X, Y] = at(-1.500, 5); for (let b = -1; b < (big ? 5 : 3); b++) for (let a = -2; a < 3; a++) P(X + a, Y + b, a + b < 0 ? '#3a3440' : '#17121c'); }
};

/* ── 옷 ── 소속 제복을 한 줄로: coat=겉옷 길이, lin=안감, vest, shirt, slv=소매, cape */
/* 팔이 머리 뒤로 지나가야 얼굴이 보이는 자세 */
const FORE = { over: 1, cast: 1, rise: 1, upper: 1, kick: 1, guard: 1 };
const POLE = { bat: 30, glaive: 20, halberd: 24, spear: 20, axe: 26, staff: 16, harpoon: 20, bspear: 20, scythe: 16, brush: 24, horn: 26, ladle: 28, parasol: 20 };
const FIT_ = {
  coat: { coat: 26, open: 1 }, army: { coat: 26, shut: 1, belt: 1 }, jade: { coat: 24, open: 1, trim: 1 }, collar: { coat: 22, open: 1, hc: 1 }, scarf: { coat: 20, open: 1, scarf: 1 }, haori: { coat: 27, open: 1, trim: 1, wide: 1 }, worn: { coat: 16, open: 1 }, fur: { coat: 18, open: 1, fur: 1 },
  open: { coat: 2, open: 1, roll: 1 }, vest: { vest: 1, ss: 1 }, brace: { ss: 1, brace: 1 }, cape: { cape: 1 }, drape: { cape: 1, vest: 1, ss: 1 }
};
Dot.human = (l, pose, o = {}) => {
  const q0 = POSE[pose](l), pole = POLE[l.w], idle = pose == 'idle0' || pose == 'idle1', c = o.c || 1.4, q = pose == 'over' ? { ...q0, h: [[34, 16], [62, 13]], wa: -34 } : !idle ? q0 : pole ? { ...q0, h: [q0.h[0], [61, q0.h[1][1]]], wa: pole + (pose == 'idle1' ? 1 : 0) } : l.w == 'katana' ? { ...q0, wa: 126 } : q0, z = l.z || 1, wd = (l.bw || 1) * .5 + .5, kx = o.kx || 1.3, ky = o.ky || 1.1;
  cv = cv || Object.assign(document.createElement('canvas'), { width: Math.round(W0 * R), height: Math.round(H0 * R) }); g = cv.getContext('2d', { willReadFrequently: true });
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, cv.width, cv.height); g.setTransform(R, 0, 0, R, FX * R, FY * R);
  const bz = .45 + z * .55, T = ([x, y]) => [(x - 46.500) * kx * bz, (y - 90) * ky * bz], hs = (o.hs || 1.06) * (.62 + z * .38);
  const hip = T(q.hip), nk = T(q.nk), hb = T(q.h[0]), hf = T(q.h[1]), F = q.f.map(T), ln = nk[0] - hip[0], F0 = { ...FIT_[l.fit || 'coat'], ...(l.u || {}) };
  const f = { x: nk[0] + 1 + ln * .12, y: nk[1] - 17.500 * hs, a: ln * .55, s: hs, lag: ln };
  const col = l.c || '#2b2a33', sg = l.sg || '#a02030', sk = l.sk || '#f6dcc8', shirt = l.sh || '#ece6e0', pant = l.pt || '#292a36', tie = l.tie || (F0.tie ?? sg), lin = l.lin || mixh(sg, '#1a0a14', .35), shoe = l.bt || '#2a2028', slv = F0.ss || F0.roll && l.fit == 'open' && l.bare ? shirt : col;
  const s1 = [nk[0] - 8.500 * wd, nk[1] + 6], s2 = [nk[0] + 9 * wd, nk[1] + 6];
  const steel = l.mir ? '#bfeaf5' : '#b4b8c8';
  /* 무기 */
  const weap = (h, w = l.w, da = 0) => { if (DW[w]) { DW[w](S, line, [h[0], h[1], q.wa + da, 1], l, steel); return; } for (const [p, k, n] of WPX[w] || []) { const tr = [h[0], h[1], q.wa + da, 1.35]; if (n) { const m = new Path2D(p); g.lineCap = 'butt'; const t2 = xf(m, tr), r = ramp(k == 'S' ? steel : k); g.strokeStyle = r[0]; g.lineWidth = n * 1.35 + 2.2; g.stroke(t2); g.strokeStyle = r[2]; g.lineWidth = n * 1.35; g.stroke(t2); g.strokeStyle = r[3]; g.lineWidth = n * .5; g.stroke(mv(t2, .7, -.5)); } else S(p, k == 'S' ? steel : k, { tr, sh: 2.4, hl: 1.6 }); } };
  const limb = (a, b, w0, w1, k, bend, ex = {}) => { const m = [(a[0] + b[0]) / 2 + bend[0], (a[1] + b[1]) / 2 + bend[1]]; S(tube(a, m, b, t => w0 + (w1 - w0) * t), k, { sh: 2.6, hl: 1.5, ...ex }); return m; };
  const hand = p => S('M-3.200 0A3.200 3.200 0 1 1 3.200 0A3.200 3.200 0 1 1 -3.200 0Z', l.gl || sk, { tr: [p[0], p[1], 0, 1], sh: 1.6, hl: 1 });
  const arm = (a, b, back) => {
    const w = 4.600 * wd, bend = q.up && !back ? [5, 7] : back ? [-3, 1] : [3, 3], u = l.fit == 'haori' || F0.wide ? 7 : 4.200 * wd;
    if (F0.roll && l.bare) { limb(a, b, 3.600 * wd, 3.200, sk, bend, { b: back ? 1 : 2 }); const m = [(a[0] + b[0]) / 2 + bend[0] * .8, (a[1] + b[1]) / 2 + bend[1] * .8]; limb(a, m, w, w + .4, shirt, [0, 0], { b: back ? 1 : 2 }); }
    else { limb(a, b, w, u, slv, bend, { b: back ? 1 : 2, d: r => { const m = [(a[0] + b[0]) / 2 + bend[0] * .5, (a[1] + b[1]) / 2 + bend[1] * .5]; line(`M${m[0] - 3} ${m[1] - 1}l6 2`, r[1], 1.2); line(`M${m[0] - 2} ${m[1] - 3}l5 1`, r[3], 1); } }); const e = [a[0] * .12 + b[0] * .88, a[1] * .12 + b[1] * .88], an = Math.atan2(b[1] - a[1], b[0] - a[0]) * 180 / Math.PI; S(`M-1.600 ${-u - .3}H1.800V${u + .3}H-1.600Z`, F0.ss ? mixh(col, '#ffffff', .1) : F0.trim ? sg : shirt, { tr: [e[0], e[1], an, 1], sh: 0, hl: 0 }); }
    if (l.band2 && !back) { const e = [a[0] * .6 + b[0] * .4 + 2, a[1] * .6 + b[1] * .4 + 1]; S(`M${e[0] - 5} ${e[1] - 2}h10v4h-10Z`, sg, { sh: 1 }); }
    hand(b);
  };
  const hem = (hip[1] + (F0.coat || 0) * bz), dx = -ln * .7, wb = 9.500 * wd, wh = 7.800 * wd;
  if (q.up) weap(hf); if (l.back) weap([nk[0] - 2, nk[1] + 14], l.back, -q.wa + (l.backa ?? 118));
  /* 뒤에 걸친 것 */
  if (F0.cape) S(poly([[nk[0] - 9 * wd, nk[1] + 3], [nk[0] + 9 * wd, nk[1] + 3], [hip[0] + 13 + dx * 1.6, -12], [hip[0] + 7 + dx * 1.6, -7], [hip[0] - 2 + dx * 1.8, -11], [hip[0] - 10 + dx * 1.8, -5], [hip[0] - 20 + dx * 2, -9]]), col, { b: 1, d: r => { for (const k of [-10, -3, 5]) line(`M${nk[0] + k * .5} ${nk[1] + 10}L${hip[0] + k * 1.4 + dx * 1.7} -8`, k == -3 ? lin : r[0], k == -3 ? 2.6 : 1.4); } });
  if (F0.coat > 8) S(poly([[hip[0] - wb, hip[1] - 8], [hip[0] + wb, hip[1] - 8], [hip[0] + wb + 3 + dx, hem - 2], [hip[0] - wb - 5 + dx, hem]]), lin, { b: 1, hl: 0 });
  hairBack(l, f);
  arm(s1, hb, 1); if (l.w == 'fist' || l.w == 'claw2' || l.w == 'gaunt') weap(hb, l.w, 20);
  /* 다리 */
  for (const i of [0, 1]) {
    const e = F[i], a = [hip[0] + (i ? 4 : -4) * wd, hip[1]], ank = [e[0], e[1] - 6], w = 5 * wd;
    const m = [(a[0] + ank[0]) / 2 + (q.kn?.[i]?.[0] ?? 1.600), (a[1] + ank[1]) / 2];
    S(tube(a, m, ank, t => w - t * .9), pant, { b: i ? 2 : 1, sh: 2.8, hl: 1.4, d: r => { line(`M${a[0] + 1} ${a[1] + 4}Q${m[0] + 1.500} ${m[1]} ${ank[0] + .8} ${ank[1]}`, r[i ? 3 : 2], 1.1); line(`M${m[0] - 4} ${m[1] + 1}l5 2`, r[0], 1.1); } });
    S(`M-5.200 -7.500H4L5 -5Q10.500 -4 10.500 -.4V.6H-5.400Z`, shoe, { tr: [e[0], e[1], (q.fa?.[i] || 0), 1], b: i ? 2 : 1, sh: 2, hl: 1.4, d: r => { line(`M${e[0] + 3} ${e[1] - 4}h4`, r[4], 1.5); } });
  }
  /* 몸통 */
  const tor = poly([[nk[0] - 9 * wd, nk[1] + 4], [nk[0] - 4, nk[1] + 1], [nk[0] + 5, nk[1] + 1], [nk[0] + 9.500 * wd, nk[1] + 4], [nk[0] + 9.500 * wd, nk[1] + 13], [hip[0] + wh, hip[1] + 2], [hip[0] - wh, hip[1] + 2], [nk[0] - 9.500 * wd, nk[1] + 13]]);
  const mid = t => [nk[0] + 2.500 + (hip[0] - nk[0]) * t, nk[1] + (hip[1] - nk[1]) * t], M1 = mid(.55), M2 = mid(.92);
  S(tor, F0.shut ? col : shirt, { sh: 3.6 });
  if (F0.vest || l.vest) S(poly([[nk[0] - 9 * wd, nk[1] + 4], [nk[0] - 3, nk[1] + 2], M1, [nk[0] + 7, nk[1] + 2], [nk[0] + 9 * wd, nk[1] + 4], [nk[0] + 9 * wd, nk[1] + 13], [hip[0] + wh, hip[1] + 1], [M2[0], M2[1] + 3], [hip[0] - wh, hip[1] + 1], [nk[0] - 9 * wd, nk[1] + 13]]), l.vest || col, { d: r => { line(`M${M1[0]} ${M1[1]}L${M2[0]} ${M2[1] + 3}`, r[0], 1.2); for (const t of [.62, .78]) { const b = mid(t); g.fillStyle = '#d8b868'; g.fillRect(b[0] - 2.600, b[1], 1.700, 1.700); } } });
  if (F0.brace) for (const k of [-5, 6]) line(`M${nk[0] + k} ${nk[1] + 2}L${hip[0] + k * .8} ${hip[1]}`, mixh(col, '#0a0610', .2), 2.2);
  /* 목깃과 넥타이 */
  if (!l.bareneck && !F0.shut) { S(poly([[nk[0] + 1.200, nk[1] + 2], [nk[0] + 5, nk[1] + 2], [nk[0] + 4.500, nk[1] + 5], [M1[0] + 2.400, M1[1] + 4], [M1[0] + .2, M1[1] + 7], [M1[0] - 2, M1[1] + 4], [nk[0] + 1.800, nk[1] + 5]]), tie, { sh: 1.4, hl: 1.2 }); S(`M${nk[0] - 4} ${nk[1] - 1}L${nk[0] + 3} ${nk[1] + 3}L${nk[0] - 2} ${nk[1] + 7}ZM${nk[0] + 9} ${nk[1] - 1}L${nk[0] + 3.500} ${nk[1] + 3}L${nk[0] + 7.500} ${nk[1] + 7}Z`, '#fbf6ee', { sh: 0, hl: 0, l: .9, lc: '#5a5060' }); }
  /* 허리띠 */
  S(poly([[hip[0] - wh - .4, hip[1] - 2], [hip[0] + wh + .4, hip[1] - 2], [hip[0] + wh + .4, hip[1] + 1.600], [hip[0] - wh - .4, hip[1] + 1.600]]), l.belt || '#3a2a26', { sh: 0, hl: .8 }); g.fillStyle = l.bk || '#d8b050'; g.fillRect(hip[0] + 1, hip[1] - 1.800, 3.600, 3); g.fillStyle = '#5a3a18'; g.fillRect(hip[0] + 2.200, hip[1] - .800, 1.300, 1.200);
  /* 겉옷 */
  if (F0.coat !== undefined) {
    const cd = r => { line(`M${nk[0] - 6} ${nk[1] + 12}L${hip[0] - 7 + dx * .3} ${hip[1] + 4}L${hip[0] - 9 + dx} ${hem}`, r[1], 1.5); line(`M${nk[0] - 3.500} ${nk[1] + 14}L${hip[0] - 4 + dx * .3} ${hip[1] + 6}`, r[3], 1.1); };
    const g1 = F0.shut ? 2 : -2, g2 = F0.shut ? 2 : 6.500, low = F0.coat > 8;
    S(poly([[nk[0] - 10 * wd, nk[1] + 4], [nk[0] - 4, nk[1] + .5], [nk[0] - 1 + (F0.shut ? 3 : 0), nk[1] + 6], [hip[0] + g1, hip[1] - 5], [hip[0] + g1 - 1 + dx * .6, hem - 1], ...(low ? [[hip[0] - 6 + dx, hem + 2]] : []), [hip[0] - wb - (low ? 6 : 0) + dx, hem - 1], [hip[0] - wb, hip[1] - 6], [nk[0] - 10.500 * wd, nk[1] + 12]]), col, { d: cd, sh: 4 });
    S(poly([[nk[0] + 10 * wd, nk[1] + 4], [nk[0] + 6, nk[1] + .5], [nk[0] + 6.500 - (F0.shut ? 3 : 0), nk[1] + 6], [hip[0] + g2, hip[1] - 5], [hip[0] + g2 + 1 + dx * .6, hem - 2], [hip[0] + wb + (low ? 4 : 0) + dx, hem - 3], [hip[0] + wb, hip[1] - 6], [nk[0] + 10.500 * wd, nk[1] + 12]]), col, { d: r => line(`M${nk[0] + 8.500} ${nk[1] + 9}L${hip[0] + wb - 1.500 + dx * .6} ${hem - 4}`, r[4], 1), sh: 2 });
    /* 라펠 */
    if (F0.open) { const lp = l.lap || mixh(col, '#8a90b0', .16); S(poly([[nk[0] - 5, nk[1] + 1], [nk[0] - 1, nk[1] + 4], [M1[0] - 3, M1[1] + 3], [nk[0] - 6, nk[1] + 10], [nk[0] - 4, nk[1] + 8]]), lp, { sh: 0, hl: 1.2, l: 1 }); S(poly([[nk[0] + 8, nk[1] + 1], [nk[0] + 6, nk[1] + 4], [M1[0] + 4, M1[1] + 3], [nk[0] + 9.500, nk[1] + 9]]), lp, { sh: 0, hl: 1.2, l: 1 }); }
    if (F0.shut) for (const t of [.25, .45, .65]) for (const k of [-3, 3]) { const b = mid(t); g.fillStyle = '#e0c070'; g.fillRect(b[0] + k - .5, b[1], 1.900, 1.900); }
    if (F0.trim) { line(`M${nk[0] - 1.500} ${nk[1] + 6}L${hip[0] + g1 - .5} ${hip[1] - 5}L${hip[0] + g1 - 1.500 + dx * .6} ${hem - 1}`, sg, 2.2); if (low) line(`M${hip[0] - wb - 5 + dx} ${hem - 2.500}L${hip[0] - 6 + dx} ${hem}L${hip[0] + g1 - 2 + dx * .6} ${hem - 2.500}`, sg, 2); }
    if (low && !F0.trim) line(`M${hip[0] - wb - 4 + dx} ${hem - 2.600}L${hip[0] - 6 + dx} ${hem - .4}L${hip[0] + g1 - 2 + dx * .6} ${hem - 2.800}`, ramp(col)[3], 1.1);
  }
  if (l.skirt) { const y = -(90 - (l.skl || 82)) * ky - 4; S(poly([[hip[0] - wh, hip[1] - 2], [hip[0] + wh, hip[1] - 2], [hip[0] + 15 * wd + dx, y - 2], [hip[0] + 6 + dx, y + 1], [hip[0] - 5 + dx, y - 1], [hip[0] - 16 * wd + dx, y + 1]]), l.skirt, { d: r => { for (const k of [-9, -3, 4, 9]) line(`M${hip[0] + k * .6} ${hip[1] + 3}L${hip[0] + k * 1.5 + dx} ${y}`, r[k == 4 ? 3 : 1], 1.4); line(`M${hip[0] - 18 + dx} ${y - 3}L${hip[0] + 18 + dx} ${y - 5}`, sg, 1.8); } }); }
  if (l.apron) S(poly([[nk[0] - 4, nk[1] + 9], [nk[0] + 8, nk[1] + 9], [hip[0] + 8, hip[1]], [hip[0] + 9, -14], [hip[0] - 5, -13], [hip[0] - 5, hip[1]]]), l.apron, {});
  if (F0.cape) { S(poly([[nk[0] - 11 * wd, nk[1] + 15], [nk[0] - 10 * wd, nk[1] + 4], [nk[0] - 3, nk[1]], [nk[0] + 6, nk[1]], [nk[0] + 11 * wd, nk[1] + 4], [nk[0] + 11 * wd, nk[1] + 13], [nk[0] + 4, nk[1] + 17], [nk[0] - 4, nk[1] + 19]]), l.cc || col, { d: r => { line(`M${nk[0] - 5} ${nk[1] + 7}L${nk[0] - 7} ${nk[1] + 18}`, r[1], 1.5); line(`M${nk[0] + 7} ${nk[1] + 6}L${nk[0] + 8} ${nk[1] + 13}`, r[4], 1.1); } }); S(`M-2 -2H2V2H-2Z`, sg, { tr: [nk[0] + 3, nk[1] + 4, 45, 1], sh: 0, hl: 1 }); }
  if (F0.hc) S(poly([[nk[0] - 8, nk[1] + 5], [nk[0] - 8, nk[1] - 4], [nk[0], nk[1] + 3], [nk[0] + 10, nk[1] - 4], [nk[0] + 10, nk[1] + 5], [nk[0] + 3, nk[1] + 9]]), l.hcol || sg, { sh: 2 });
  if (F0.scarf) { S(`M${nk[0] - 8} ${nk[1] + 5}Q${nk[0] - 22 - ln} ${nk[1] + 6} ${nk[0] - 25 - ln} ${nk[1] + 20}L${nk[0] - 18 - ln} ${nk[1] + 21}Q${nk[0] - 15 - ln} ${nk[1] + 12} ${nk[0] - 4} ${nk[1] + 10}Z`, sg); S(`M${nk[0] - 10} ${nk[1] + 4}Q${nk[0] - 9} ${nk[1] - 3} ${nk[0] + 1} ${nk[1] - 2}Q${nk[0] + 11} ${nk[1] - 3} ${nk[0] + 12} ${nk[1] + 4}Q${nk[0] + 2} ${nk[1] + 11} ${nk[0] - 10} ${nk[1] + 4}Z`, sg, { d: r => line(`M${nk[0] - 8} ${nk[1] + 2}Q${nk[0]} ${nk[1] + 6} ${nk[0] + 10} ${nk[1] + 1}`, r[1], 1.4) }); }
  if (F0.fur) for (let i = -4; i <= 4; i++) S('M-4 -3L-1 -5L3 -3L5 1L2 4L-3 3Z', l.furc || '#cdbda8', { tr: [nk[0] + 1 + i * 2.900, nk[1] + 3 + Math.abs(i) * .7, i * 24, .9], sh: 1.5, hl: 1.2, l: .8 });
  /* 머리 */
  S(poly([[nk[0] - 2.500, nk[1] - 6], [nk[0] + 5, nk[1] - 6], [nk[0] + 5, nk[1] + 2], [nk[0] + 1.500, nk[1] + 4], [nk[0] - 2.500, nk[1] + 2]]), sk, { b: 1, sh: 0, hl: 0 });
  const fore = FORE[pose]; if (fore) { if (!q.up) weap(hf); arm(s2, hf, 0); if (l.w == 'gaunt' || l.w == 'fist' || l.w == 'claw2') weap(hf); } else if (idle && pole) weap(hf);
  if (l.clock) clockHead(l, f); else { face(l, f); if (l.mask) { HT(f); S('M-12 7Q3 5 18 7Q16 16 6 19Q-6 18 -12 7Z', l.mask, {}); g.restore(); } hairFront(l, f); acc(l, f, sg); }
  /* 앞팔 */
  if (!fore) { if (!q.up && !(idle && pole)) weap(hf); arm(s2, hf, 0); } if (!fore && (l.w == 'gaunt' || l.w == 'fist' || l.w == 'claw2')) weap(hf);
  if (l.shield) { const h = [hb[0] - 1, hb[1] - 4]; S('M-13 -14Q0 -19 13 -14Q15 8 0 19Q-15 8 -13 -14Z', '#4a4c58', { tr: [h[0], h[1], 0, .92], sh: 4, hl: 2.4, d: r => { line(`M${h[0]} ${h[1] - 15}V${h[1] + 15}M${h[0] - 11} ${h[1] - 1}H${h[0] + 11}`, r[4], 1.8); } }); S('M-5 0A5 5 0 1 1 5 0A5 5 0 1 1 -5 0Z', '#8a8c98', { tr: [h[0], h[1], 0, 1] }); }
  if (l.crack) { let x = f.x + 7, y = f.y - 16, p = `M${x} ${y}`; for (let k = 0; k < 13; k++) { x += [-4, 3, -3, 4, -5, 2, -3][k % 7]; y += 6; p += `L${x} ${y}`; if (k % 3 == 1) p += `l${k % 2 ? 7 : -7} 4L${x} ${y}`; } line(p, '#7ad8f0', 2.6); line(p, '#f0fdff', 1.4); }
  return conv(l, f, c, q, o);
};
const clockHead = (l, f) => { HT(f);
  S('M-13 -12Q-30 -20 -22 -31Q-12 -36 -7 -21Z', '#e8472e', {}); S('M8 -21Q12 -36 24 -29Q31 -20 16 -12Z', '#f0582e', {}); S('M-10 -22Q-8 -40 2 -33Q6 -42 11 -22Z', '#ff9a3a', { d: r => { g.fillStyle = '#ffe08a'; g.fill(new Path2D('M-4 -20Q-2 -32 3 -27Q7 -33 7 -20Z')); } });
  S('M-22 0A22 22 0 1 1 22 0A22 22 0 1 1 -22 0Z', '#6a1f26', { tr: [2, 0, 0, 1], sh: 4, hl: 3 }); S('M-17 0A17 17 0 1 1 17 0A17 17 0 1 1 -17 0Z', '#efe2c6', { tr: [3, 0, 0, 1], sh: 4, hl: 0, d: () => { for (let i = 0; i < 12; i++) { const a = i / 6 * Math.PI, w = i % 3 ? 1.4 : 2.6; g.fillStyle = '#3a1a1c'; g.fillRect(3 + Math.sin(a) * 14 - w / 2, -Math.cos(a) * 14 - w / 2, w, w); } } });
  line('M3 1V-11', '#1a0e14', 2.8); line('M3 0L11 5', '#1a0e14', 2.8); g.fillStyle = '#d03030'; g.fillRect(1.500, -1.500, 3, 3); g.restore(); };
const acc = (l, f, sg) => { HT(f);
  const none = l.none;
  if (l.beard) { g.fillStyle = mixh(l.sk || '#f6dcc8', l.hc || '#5a3d2e', .42); g.fill(new Path2D('M-6 13Q0 15 3 16L10 16Q15 14 17 10Q14 17.500 6 18.500Q-1 17.500 -6 13Z')); }
  if (l.stache) S('M1 12Q7 9.500 14 12Q8 13.500 1 12Z', l.hc, { sh: 0, hl: 0, l: .9 });
  if (l.mand) { S('M-3 14Q-13 24 0 34Q0 24 6 18Z', '#9aa84a', {}); S('M12 16Q24 24 14 34Q13 24 8 18Z', '#9aa84a', {}); line('M-4 -22Q-14 -42 -28 -38M10 -22Q20 -42 34 -36', '#3b3d22', 2.4); }
  if (l.wolf) { S('M-19 -6L-23 -35L-7 -21L10 -21L22 -35L22 -8L30 5L22 13L8 17L-11 14Z', l.wc || '#c9beb0', { sh: 6, hl: 2.6 }); S('M-19 -28L-16 -15L-10 -19Z', '#7c1a22', { sh: 0, hl: 0 }); S('M19 -28L18 -15L12 -19Z', '#7c1a22', { sh: 0, hl: 0 }); for (const x of [-2, 11]) { g.fillStyle = '#1a0e18'; g.fillRect(x - 1, 0, 7, 2.600); g.fillStyle = '#ffcf4a'; g.fillRect(x + 1, 2, 4, 2.600); } S('M22 6H31V12H24Z', '#1a0e18', { sh: 0, hl: 0 }); line('M6 14L22 12', '#5a3a34', 1.6); line('M5 -18V-8M0 -16L2 -9', '#b01c28', 2); }
  if (l.helm || l.h == 'helm') { S('M-23 1Q-25 -27 1 -28Q24 -27 22 -3L29 1L-26 5Z', l.hc, { sh: 6, hl: 2.6 }); line('M-25 2Q0 -4 27 0', '#1a1a16', 2); }
  if (l.cap) { S('M-21 -6Q-25 -29 1 -29Q25 -28 21 -8Z', l.cap, { sh: 5 }); S('M-21 -8Q0 -13 21 -9L30 -3Q4 -7 -18 -3Z', '#1a1620', { sh: 0 }); S('M3 -21h6v6h-6Z', '#e8c050', { sh: 1, hl: 1, tr: [0, 0, 0, 1] }); }
  if (l.priest) { S('M-21 -8Q-23 -24 -16 -31L-14 -46Q1 -52 17 -46L19 -31Q25 -24 22 -9Q1 -17 -21 -8Z', l.priest, { sh: 5 }); line('M-17 -29Q1 -35 20 -29', '#e8dfc8', 3); line('M1 -49V-34', sg, 3); }
  if (l.maid) { S('M-18 -15Q1 -29 19 -14L22 -20Q17 -24 14 -24Q12 -29 7 -28Q3 -33 -2 -29Q-8 -31 -10 -26Q-17 -26 -21 -19Z', '#f6f2ec', { sh: 2 }); }
  if (l.straw) { S('M-31 -7Q0 -19 34 -6L18 -13Q17 -34 1 -34Q-16 -33 -16 -13Z', '#d8b86a', { sh: 5 }); line('M-16 -15Q1 -21 18 -14', '#a02430', 3.4); }
  if (l.band) { S('M-22 -10Q0 -23 22 -10L22 -4Q0 -16 -22 -3Z', l.band, { sh: 1.4 }); S('M-20 -8L-36 -1L-33 4L-20 -3ZM-20 -6L-32 9L-27 12L-18 -2Z', l.band, { sh: 1.4 }); }
  if (l.wreath) for (let k = 0; k < 9; k++) { const a = -2.95 + k * .35; S('M-3.500 0L-1.200 -1.200L0 -3.500L1.200 -1.200L3.500 0L1.200 1.200L0 3.500L-1.200 1.200Z', ['#e8a0b0', '#f4e2a0', '#9ac06a'][k % 3], { tr: [1 + Math.cos(a) * 21, -5 + Math.sin(a) * 15, k * 20, 1.15], sh: 1, hl: 1, l: .9 }); }
  if (l.mark) { S('M0 -4L2.500 0L0 4L-2.500 0Z', l.mark, { tr: [7, -5, 0, .9], sh: 0, hl: 1, l: .8 }); }
  if (l.orb) { S('M-25 -2A26 26 0 1 1 27 -2A26 26 0 1 1 -25 -2Z', l.orb, { sh: 6, hl: 3, d: () => { g.fillStyle = l.orb2 || '#7a8ad0'; g.fill(new Path2D('M-30 5Q-12 -6 2 4Q16 13 32 0V40H-30Z')); g.fillStyle = mixh(l.orb2 || '#7a8ad0', '#ffffff', .4); g.fill(new Path2D('M-30 5Q-12 -6 2 4Q16 13 32 0V3Q16 16 2 7Q-12 -3 -30 8Z')); g.fillStyle = '#ffffff'; g.fillRect(-14, -16, 9, 3); g.fillRect(-17, -12, 3, 7); g.fillRect(9, 10, 3, 3); g.fillRect(-4, 15, 3, 3); } }); S('M0 0Q-8 -10 -9 -2Q-8 3 0 1Q8 3 9 -2Q8 -10 0 0Z', '#c8b4f0', { tr: [9, -8, -16, 1], sh: 1, hl: 1.4 }); }
  if (l.box) { S('M-24 -27L18 -31L28 -20L28 18L-14 23L-24 15Z', '#23212c', { sh: 6, hl: 2.4 }); S('M-24 -27L18 -31L28 -20L-14 -16Z', '#4a4658', { sh: 0 }); S('M-7 -6H19V10H-7Z', '#c8322c', { sh: 0 }); line('M-2 0H14M-2 5H14', '#f4e2d0', 2); }
  if (l.smile && !none) { line('M-3 11Q7 18 16 10', '#7a1a26', 2); }
  if (l.drip) for (const [a, n] of [[-6, 12], [6, 17], [14, 11]]) line(`M${a} 8V${8 + n}`, l.drip, 2.6);
  if (l.bandage) line('M-14 -4L20 2M-13 4L19 -5', '#e8dfd0', 3);
  if (l.band0) S('M-20 -8Q0 -25 20 -9L20 -5Q0 -20 -20 -4Z', l.band0, { sh: 1 });
  if (l.gem) { S('M-19 -2l4 -4l4 4l-4 5Z', l.gem, { sh: 1, hl: 1.4 }); }
  if (l.crown) S('M-14 -14L-17 -33L-8 -23L1 -39L10 -23L19 -33L17 -14Q1 -20 -14 -14Z', l.crown, {});
  if (l.top) { S('M-14 -15L-15 -44H17L16 -15Z', l.top, { sh: 5 }); S('M-24 -13Q1 -20 27 -12L20 -8Q1 -15 -18 -9Z', l.top, {}); line('M-14 -20Q1 -24 16 -20', sg, 4); }
  if (l.beret) S('M-23 -8Q-26 -28 1 -29Q25 -29 21 -9Q0 -20 -23 -8Z', l.beret, {});
  if (l.gat) { S('M-36 -5L2 -36L40 -4Q3 -16 -36 -5Z', l.gat, { sh: 6 }); line('M2 -33L-14 -11M2 -33L2 -13M2 -33L20 -11M2 -33L-25 -8M2 -33L31 -8', mixh(l.gat, '#0a0610', .4), 1.3); if (l.gat2) S('M20 -19L40 -4L26 -6L29 -12Z', '#14060a', { sh: 0, hl: 0 }); }
  if (l.horn) { S('M-14 -16Q-22 -30 -36 -36Q-26 -24 -20 -12Z', l.horn, {}); S('M14 -18Q20 -34 36 -40Q28 -24 20 -12Z', l.horn, {}); }
  if (l.h == 'hood') S('M-22 26Q-30 -26 2 -27Q26 -26 23 -2L20 4Q18 -13 4 -13Q-10 -12 -9 8Q-9 20 -4 26Z', l.hc, { sh: 5 });
  g.restore(); };

/* 무기 도안: 손이 (0,0), 위가 날 */
const DW = {
  great: (S, line, t, l, st) => { S('M-2.200 16H2.200V-6H-2.200Z', '#3a2a30', { tr: t, sh: 1.2 }); S('M-3 16h6l-3 5Z', '#c8ccd8', { tr: t, sh: 1 }); S('M-12 -6L-10 -10H10L12 -6L4 -4H-4Z', '#8a8c9c', { tr: t, sh: 2 }); S('M-6.500 -10L-6 -62L0 -72L6 -62L6.500 -10Z', st, { tr: t, sh: 4, hl: 2.4 }); line('M0 -12V-62', '#6a6c80', 1.8, t); line('M-4 -20h3M-4 -28h3M-4 -36h3', '#4a4c5c', 1.3, t); },
  katana: (S, line, t) => { S('M-2.400 14H2.400V-4H-2.400Z', '#8e1420', { tr: t, sh: 1.2 }); line('M-2.500 10L2.500 6M-2.500 5L2.500 1', '#2a0a10', 1.2, t); S('M-5 -4H5V-7H-5Z', '#c8a050', { tr: t, sh: 1 }); S('M-2.600 -7Q-3 -42 -8 -66L-3 -62Q3 -40 2.600 -7Z', '#c4141c', { tr: t, sh: 2, hl: 1.5 }); line('M-2 -24h4M-3 -44h4', '#e8b050', 1.8, t); },
  lance: (S, line, t, l, st) => { S('M-2.400 20H2.400V-2H-2.400Z', '#4a3a30', { tr: t, sh: 1.2 }); S('M-12 0Q0 -9 12 0L9 -8H-9Z', '#b8923e', { tr: t, sh: 2 }); S('M-8.500 -7L0 -78L8.500 -7Z', st, { tr: t, sh: 4.500, hl: 2.4 }); line('M-1 -8L0 -66', '#6a6c80', 1.6, t); line('M-7 -18L7 -18M-5.500 -32L5.500 -32M-4 -46H4', '#7a7c90', 1.4, t); },
  bat: (S, line, t) => { S('M-2.200 8H2.200L5 -30Q5 -40 0 -40Q-5 -40 -5 -30Z', '#8a5a3a', { tr: t, sh: 2.4, hl: 1.6 }); line('M-3 4L3 1M-3 -1L3 -4M-3 -6L3 -9', '#d8cdb8', 1.7, t); S('M-3.200 8h6.400v3h-6.400Z', '#4a2e24', { tr: t, sh: 1 }); for (const y of [-22, -29, -35]) { line(`M-7 ${y}H7`, '#9a9caa', 1.6, t); } },
  mace: (S, line, t, l, st) => { S('M-2 14H2V-26H-2Z', '#5a5460', { tr: t, sh: 1.2 }); line('M-2 10H2M-2 5H2', '#a08a60', 1.6, t); for (let i = 0; i < 8; i++) S('M-3 -9L0 -17L3 -9Z', st, { tr: [t[0] + Math.sin(t[2] * Math.PI / 180) * 34, t[1] - Math.cos(t[2] * Math.PI / 180) * 34, t[2] + i * 45, .95], sh: 1.4, hl: 1.2 }); S('M-10 -34A10 10 0 1 1 10 -34A10 10 0 1 1 -10 -34Z', st, { tr: t, sh: 4, hl: 2.2 }); },
  axe: (S, line, t, l, st) => { S('M-2.200 26H2.200V-52H-2.200Z', '#5a3a2c', { tr: t, sh: 1.2 }); line('M-2.200 8H2.200M-2.200 2H2.200M-2.200 -4H2.200', '#a08a60', 1.6, t); S('M2 -46L10 -50L24 -60Q31 -42 23 -24L10 -34L2 -34Z', st, { tr: t, sh: 4, hl: 2.6 }); line('M12 -46L12 -37', '#5a5c70', 2, t); S('M-2 -45L-13 -41L-2 -36Z', st, { tr: t, sh: 2 }); },
  halberd: (S, line, t, l, st) => { S('M-1.900 36H1.900V-50H-1.900Z', '#4a3230', { tr: t, sh: 1.2 }); S('M-3.200 -48L0 -70L3.200 -48Z', st, { tr: t, sh: 1.8 }); S('M1.500 -44L8 -47L20 -54Q25 -40 18 -28L8 -36L1.500 -34Z', st, { tr: t, sh: 3.4, hl: 2.2 }); S('M-1.500 -42L-14 -38L-1.500 -34Z', st, { tr: t, sh: 1.6 }); line('M-2 -30H2M-2 -26H2', '#c8a050', 1.8, t); },
  glaive: (S, line, t, l, st) => { S('M-1.900 38H1.900V-38H-1.900Z', '#a02830', { tr: t, sh: 1.2 }); S('M-4 -36h8v-4h-8Z', '#d8b050', { tr: t, sh: 1 }); S('M-3 -40Q-10 -58 4 -74Q12 -58 4 -40Z', st, { tr: t, sh: 3, hl: 2.2 }); line('M-1 -44Q-4 -58 4 -68', '#6a6c80', 1.4, t); S('M-3 34h3v8h-3Z', '#c8202c', { tr: t, sh: 1 }); },
  spear: (S, line, t, l, st) => { S('M-1.900 36H1.900V-42H-1.900Z', '#4a3a34', { tr: t, sh: 1.2 }); S('M-5 -42L0 -66L5 -42L0 -37Z', st, { tr: t, sh: 2.6, hl: 1.8 }); line('M0 -42V-60', '#6a6c80', 1.2, t); line('M-3 -34H3M-3 -30H3', '#c8a050', 1.6, t); },
  dagger: (S, line, t, l, st) => { S('M-2 7H2V-3H-2Z', '#3a2a30', { tr: t, sh: 1 }); S('M-5 -3H5V-6H-5Z', '#b8a060', { tr: t, sh: 1 }); S('M-2.800 -6L-2.400 -24L1 -31L3 -24V-6Z', st, { tr: t, sh: 2, hl: 1.4 }); },
  sword: (S, line, t, l, st) => { S('M-2 9H2V-5H-2Z', '#4a2e2a', { tr: t, sh: 1 }); S('M-7 -5H7V-8H-7Z', '#c8a050', { tr: t, sh: 1 }); S('M-3 -8L-3 -48L0 -56L3.200 -48V-8Z', st, { tr: t, sh: 2.4, hl: 1.6 }); line('M0 -10V-44', '#7a7c90', 1.2, t); },
  gaunt: (S, line, t, l, st) => { S('M-6.500 9L-8 -4L-5 -10H6L8 -3L6 9Z', '#8a8c9a', { tr: t, sh: 4, hl: 2.2 }); line('M-7 3H7M-7 -2H7', '#3a3c48', 1.5, t); line('M-3 -10V-5M1 -10V-5M4.500 -9V-5', '#3a3c48', 1.2, t); },
  cane: (S, line, t) => { const u = Math.abs(t[2]) < 12, d = u ? [t[0], t[1], 0, 1] : t; if (u) { S('M-1.700 -3H1.700V32H-1.700Z', '#3a2a28', { tr: d, sh: 1 }); S('M-5 -7Q0 -11 5 -7L4 -2H-4Z', '#d9b45b', { tr: d, sh: 1.4 }); } else { S('M-1.700 10H1.700V-40H-1.700Z', '#3a2a28', { tr: d, sh: 1 }); S('M-4 8Q0 16 4 8Z', '#d9b45b', { tr: d, sh: 1 }); } },
  rifle: (S, line, t, l, st) => { S('M-3.400 15L4 12L3 -6H-3.200Z', '#6a4530', { tr: t, sh: 1.6 }); S('M-2.600 -4H2.600V-34H-2.600Z', '#5a5c6a', { tr: t, sh: 1.8 }); S('M-1.400 -34H1.400V-56H-1.400Z', '#7a7c8a', { tr: t, sh: 1 }); S('M-6 -8H-2V-22H-5Z', '#3a3440', { tr: t, sh: 1 }); S('M2 -2h4v5h-4Z', '#3a3440', { tr: t, sh: 0 }); },
  pistol: (S, line, t) => { S('M-5 6L1 5L2 -4H-4Z', '#3a2a26', { tr: t, sh: 1.4 }); S('M-3 -2H3.400V-22H-3Z', '#7a7c8a', { tr: t, sh: 2, hl: 1.6 }); line('M-3 -8H3M-3 -14H3', '#3a3c48', 1.2, t); },
  hammer: (S, line, t, l, st) => { S('M-2.200 20H2.200V-38H-2.200Z', '#5a3a2c', { tr: t, sh: 1.2 }); S('M-15 -36L-15 -54L16 -56L17 -35Z', st, { tr: t, sh: 5, hl: 2.8 }); line('M-10 -36V-54M11 -35V-55', '#5a5c70', 1.8, t); },
  nail: (S, line, t) => { S('M-2.600 10L-2 -42L0 -56L2 -42L2.600 10Z', '#b8a890', { tr: t, sh: 2, hl: 1.5 }); S('M-9 10H9V15H-9Z', '#d8cdb8', { tr: t, sh: 1.4 }); line('M-2 -8H2M-2 -16H2', '#8a2028', 1.8, t); },
  harpoon: (S, line, t, l, st) => { S('M-1.900 36H1.900V-44H-1.900Z', '#6b5040', { tr: t, sh: 1.2 }); S('M0 -68L8 -42L2.400 -47V-40H-2.400V-47L-8 -42Z', st, { tr: t, sh: 2.4, hl: 1.7 }); line('M-3 -32H3M-3 -28H3M-3 -24H3', '#d8c89a', 1.7, t); },
  bspear: (S, line, t) => { S('M-2 38H2V-40H-2Z', '#5a1018', { tr: t, sh: 1.2 }); S('M0 -74L6 -40L0 -32L-6 -40Z', '#d2202c', { tr: t, sh: 2.6, hl: 1.8 }); S('M-1 -26L-11 -35L-2 -18ZM1 -18L11 -27L2 -10Z', '#d2202c', { tr: t, sh: 1.2 }); },
  fist: (S, line, t, l, st) => { S('M-5.500 6L-6 -4L-4 -8H4.500L6 -3L5 6Z', l.gl2 || '#6a6472', { tr: t, sh: 3, hl: 1.8 }); line('M-3 -8V-4M0 -8V-4M3 -8V-4', '#e8e0d0', 1.5, t); },
  claw2: (S, line, t) => { S('M-5 5L-5 -5H5L5 5Z', '#4a4250', { tr: t, sh: 2 }); for (const x of [-4, 0, 4]) S(`M${x - 1.500} -5L${x * 1.500 + 1} -25L${x + 1.500} -5Z`, '#ece4d8', { tr: t, sh: 1, hl: 1 }); },
  podao: (S, line, t, l, st) => { S('M-2.200 34H2.200V-18H-2.200Z', '#3a1f1c', { tr: t, sh: 1.2 }); S('M-6 -18H6V-22H-6Z', '#e8c060', { tr: t, sh: 1 }); S('M-6 -22L-8 -58L6 -80L13 -62L10 -22Z', st, { tr: t, sh: 5, hl: 3 }); line('M-4 -26L-5 -54', '#ff8a3a', 2.2, t); for (const y of [-30, -40, -50]) S(`M-10 ${y}h4v3h-4Z`, '#e8c060', { tr: t, sh: 0 }); },
  claw: (S, line, t) => { const c = '#5a3a30'; S('M-5 6Q-14 -8 -6 -26Q2 -44 22 -44Q8 -34 6 -20Q5 -8 5 4Z', c, { tr: t, sh: 4, hl: 2.4 }); line('M-6 -8L4 -12M-6 -18L5 -22M-1 -28L9 -30', '#2a1614', 1.6, t); S('M6 -20Q18 -26 24 -16Q14 -16 8 -8Z', c, { tr: t, sh: 2 }); S('M5 -8Q15 -10 18 -1Q10 -4 5 2Z', c, { tr: t, sh: 2 }); line('M-7 -20Q-2 -38 12 -42', '#c08a6a', 1.6, t); }
};
Dot.W = DW;

/* ── 변환 ── */
const conv = (l, f, c, q, o) => {
  const W = Math.round(W0 / c), H = Math.round(H0 / c), D = g.getImageData(0, 0, cv.width, cv.height).data, buf = new Array(W * H).fill(null), cs = c * R, st = 1;
  const cnt = new Map();
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    cnt.clear(); let n = 0, op = 0; const x0 = Math.floor(i * cs), xm = Math.min(cv.width - 1, x0 + (cs >> 1)), ym = Math.min(cv.height - 1, Math.floor((j + .5) * cs)); if (!D[(ym * cv.width + xm) * 4 + 3] && !D[(Math.floor(j * cs) * cv.width + x0) * 4 + 3] && !D[(Math.min(cv.height - 1, Math.floor((j + 1) * cs) - 1) * cv.width + Math.min(cv.width - 1, Math.floor((i + 1) * cs) - 1)) * 4 + 3]) continue; const x1 = Math.min(cv.width, Math.floor((i + 1) * cs)), y0 = Math.floor(j * cs), y1 = Math.min(cv.height, Math.floor((j + 1) * cs));
    for (let y = y0; y < y1; y += st) for (let x = x0; x < x1; x += st) { n++; const k = (y * cv.width + x) * 4; if (D[k + 3] < 200) continue; op++; const v = D[k] << 16 | D[k + 1] << 8 | D[k + 2]; cnt.set(v, (cnt.get(v) || 0) + 1); }
    if (op < n * .42) continue; let best = 0, bv = 0;
    for (const [v, m] of cnt) { const L = (v >> 16) * .3 + (v >> 8 & 255) * .59 + (v & 255) * .11, w = m * (L < 34 ? o.dk || 1.05 : L > 205 ? 1.35 : L > 150 ? 1.12 : 1); if (w > best) { best = w; bv = v; } }
    buf[j * W + i] = [bv >> 16, bv >> 8 & 255, bv & 255];
  }
  /* 외톨이 픽셀 정리 */
  const at = (i, j) => i >= 0 && j >= 0 && i < W && j < H ? buf[j * W + i] : null;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) if (buf[j * W + i] && !at(i - 1, j) + !at(i + 1, j) + !at(i, j - 1) + !at(i, j + 1) > 3) buf[j * W + i] = null;
  const P = (i, j, v) => { if (i >= 0 && j >= 0 && i < W && j < H) buf[j * W + i] = hx(v); };
  if (!l.clock && !l.none && !l.orb && !l.box && !l.wolf) eyes(P, l, f, c, q);
  const im = new ImageData(W, H), set = (k, v, a) => { im.data[k * 4] = v[0]; im.data[k * 4 + 1] = v[1]; im.data[k * 4 + 2] = v[2]; im.data[k * 4 + 3] = a; };
  const near = (i, j, r) => { for (let b = -r; b <= r; b++) for (let a = -r; a <= r; a++) if (Math.abs(a) + Math.abs(b) <= r && at(i + a, j + b)) return 1; return 0; };
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const k = j * W + i; if (buf[k]) set(k, buf[k].map(v => clamp(Math.round((v - 104) * 1.1 + 106), 0, 255)), 255); else if (near(i, j, 1)) set(k, [8, 5, 14], 255); else if (o.out !== 1 && near(i, j, 2)) set(k, [8, 5, 14], 130); }
  const r = document.createElement('canvas'); r.width = W; r.height = H; r.getContext('2d').putImageData(im, 0, 0); r.foot = [Math.round(FX / c), Math.round(FY / c) + 1]; r.head = [Math.round((f.x + FX) / c), Math.round((f.y + FY) / c)]; return r;
};
Dot.raw = () => { const r = document.createElement('canvas'); r.width = cv.width; r.height = cv.height; r.getContext('2d').drawImage(cv, 0, 0); return r; };
/* 게임 화면은 기존과 같은 격자를 쓰므로 그대로 갈아 끼운다 */
Dot.c = 1.4;
Px.human = (l, pose) => Dot.human(l, pose, { c: Dot.c });
A.bust = (l, cls = '') => { const k = 'b' + JSON.stringify(l); if (!busts.has(k)) { const im = Px.get(l), h = im.head; busts.set(k, (l.art || !h ? im : Px.crop(im, h[0] - 24, h[1] - 22, 50, 48)).toDataURL()); } return `<img class="bust px ${cls}" alt="" src="${busts.get(k)}">`; };
}
