/* 그림 갈아 끼우기: 인물마다 서기·공격·피격 그림을 받아 도트로 맞추고, 한 장뿐이면 기울이고 밀어 움직인다.
   그림은 이 기기(IndexedDB)에만 남는다. 외형에 k(누구)와 v(몇 번째 그림)를 달아 기존 그림 캐시가 저절로 갈린다 */
const Slot = { im: {}, raw: {}, cfg: {}, ver: 0 };
{
const L = A.look, PARTS = { idle: '서기', atk: '공격', hurt: '피격' }, OWN_ = { dover: 1, thirty: 1, mole: 1, yuchae: 1, bakha: 1 };
/* 처음부터 들어 있는 그림. 넣은 그림을 빼면 이것으로 돌아온다 */
const ART0 = {}; for (const k in BUS) ART0[k] = BUS[k]; for (const k in IDART) if (IDN[k]) ART0['id_' + k] = IDART[k]; for (const k in PEOP) ART0[k] = PEOP[k]; for (const o of [MINEJ, MINEF]) for (const k in o) if (MIRROR[k.slice(3)]) ART0[k] = o[k];
const BASE = k => CREW[k] || ART0[k] && ART0[k].u, isBase = k => !!ART0[k] && !!Slot.raw[k] && Slot.raw[k].idle == ART0[k].u;
/* 이름만 다른 같은 사람은 자기 그림이 없을 때 그 사람의 그림을 쓴다 */
const SAME = { t_yisang: 'yisang', t_rodya: 'rodya', t_sinc: 'sinclair', t_outis: 'outis', couture: 'jeanne', bong: 'chicken', dulcinea: 'dul', silence: 'roland', ab_doomcal: 'calendar' }, whose = k => k && (k.startsWith('id_') ? IDN[k.slice(3)].w : SAME[k]);
const mk = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
/* 장면에만 서는 사람들. 이름표가 따로 없어 여기서 붙인다 */
const ONLY = { vergil: '베르길리우스', charon: '카론', carmen: '카르멘', asea: '아세아', bluelady: '푸른 여인', sode: '소드', mayor: '촌장', mandu: '만두 가게 주인', kiosk: '매점 주인', gramps: '할아버지' };
for (const k in CNAME) if (k.startsWith('bu_')) ONLY[k] = CNAME[k];
/* 아직 그림이 없는 사람들. 화관지기의 모습을 빌려 쓰지 않도록 따로 둔다 */
for (const [k, sg] of [['mayor', '#d8a040'], ['mandu', '#c89868'], ['kiosk', '#8a9a7a'], ['gramps', '#a8a098']]) L[k] = { sg, z: .98 };
/* 작은 짐승 자리를 쓰던 적도 사람 그림이 들어오면 사람 크기의 자리에 선다 */
/* 윤곽으로만 있던 적도 그림이 들어오면 그 그림의 키와 폭을 쓴다 */
for (const k in PEOP) if (L[k] && L[k].frm) { const { frm, gr, ...r } = L[k]; L[k] = { z: 1, w: 'none', ...r }; }
for (const k in PEOP) if (L[k] && L[k].sm) { const { art, sm, ...r } = L[k]; L[k] = { z: 1, w: 'none', ...r }; }
/* 공격 유형마다 다른 무기를 든 14번. 그림이 없으면 기본 그림으로 선다 */
const KIND = { pierce: '_p', blunt: '_b' }, KN = { _p: '관통', _b: '타격' }, KEY2 = ['me_p', 'me_b', 'mf_p', 'mf_b'];
Slot.name = k => KEY2.includes(k) ? (k[1] == 'f' ? '나(여) ' : '나 ') + KN[k.slice(2)] : k.startsWith('id_') ? SINNER[IDN[k.slice(3)].w].n + ' ' + IDN[k.slice(3)].n : k.startsWith('pj_') ? '나 ' + C.facN(k.slice(3)) : k.startsWith('pf_') ? '나(여) ' + C.facN(k.slice(3)) : k == 'me' ? '나 (14번)' : k == 'mf' ? '나(여) (14번)' : ONLY[k] ? ONLY[k] : k == 'dante' ? '단테' : SINNER[k] ? SINNER[k].n : PPL[k] ? PPL[k].n : FOE[k] ? FOE[k].n : (Object.values(FOE).find(f => f.look == k) || {}).n;
Slot.keys = () => ['me', 'me_p', 'me_b', 'mf', 'mf_p', 'mf_b', ...Object.keys(L)].filter((k, i, a) => Slot.name(k) && a.indexOf(k) == i);
/* 그림이 없는 사람: 같은 두건 인형에 고유색과 이름 첫 글자 */
for (const k in L) { const l = L[k]; if (!l.art && !l.frm && !OWN_[k]) L[k] = { doll: k == 'ish' || Slot.name(k) == '이스마엘' ? '스' : (Slot.name(k) || '?').replace(/^(거울 속의?|옛) /, '')[0], h: 'hood', hc: Dot.mix(l.sg || '#8a8a96', '#1c1a26', .35), none: 1, sk: '#17131f', fit: 'cape', c: Dot.mix(l.sg || '#8a8a96', '#1c1a26', .5), sg: l.sg || '#8a8a96', w: l.w || 'none', z: l.z || 1, bw: l.bw || 1, m: 'flat', e: 'flat' }; else L[k] = { ...l }; L[k].k = k; }
/* 인격: 두건 색은 그 수감자, 옷은 그 소속. 그림을 넣기 전에도 누가 무엇을 입었는지 보인다 */
for (const k in IDN) { const x = IDN[k], u = IDG[x.g[0]].u, s = L[x.w]; L['id_' + k] = { ...s, doll: SINNER[x.w].n[0], h: 'hood', hc: Dot.mix(s.sg, '#1c1a26', .35), none: 1, sk: '#17131f', fit: u[0], c: u[1], u: undefined, sg: s.sg, t: u[2], lt: u[2], w: x.wp, m: 'flat', e: 'flat', k: 'id_' + k }; delete L['id_' + k].v; }
/* 14번은 남성과 여성 그림을 따로 둔다: me·pj_소속, mf·pf_소속 */
for (const h of ['pj_', 'pf_']) for (const f in MIRROR) L[h + f] = { k: h + f, sg: MIRROR[f].u[2], w: MIRROR[f].w };
for (const k of KEY2) L[k] = { k, sg: '#e8bd55', w: k.endsWith('_p') ? 'spear' : 'fist' };
const MINE = { me: 1, mf: 1 }, mine = l => l && l.sex ? 'mf' : 'me';
const me0 = A.me;
/* 투영 중이고 그 투영의 그림을 넣었으면 그것을, 아니면 나의 그림을 쓴다 */
/* 외형은 고정이다. 그 인격의 그림이 있으면 그것으로 서고, 없으면 나의 그림에 그 소속의 옷 빛깔과 물건을 얹는다 */
A.me = (l, w, f) => { l = l || LOOK0; const b = mine(l), pk = (l.sex ? 'pf_' : 'pj_') + f, tk = !f && b + KIND[C.typeOf(w)], k = f && lk(pk) ? pk : tk && lk(tk) ? tk : b, dk = k == b && f && isBase(b), m = MIRROR[f]; return { ...me0(l, w), k, v: (Slot.cfg[k] || {}).v || 0, tn: dk ? m ? [m.u[1], m.u[2]] : [l.c, l.t] : undefined, rg: dk && SEAT[f] ? f : undefined }; };
Slot.sex = (l, v) => { l.sex = v ? 1 : 0; };
const of1 = A.of; A.base = (id, G) => id == 'me' ? A.of(id, G) : of1(id, G);
A.of = (id, G) => { if (id == 'me') { const p = G && E.proj(G); return p ? A.me(E.view(G).look, E.view(G).wp, p.fac) : of1(id, G); }
  if (/^p[jf]_/.test(id)) { const f = id.slice(3), m = MIRROR[f]; return A.me({ ...((G && G.look) || LOOK0), sex: id[1] == 'f' ? 1 : 0, fit: m.u[0], c: m.u[1], t: m.u[2] }, m.w, f); }
  const i = G && G.sk && SINNER[id] && C.idOn(G, id); if (!i) return of1(id, G); return L['id_' + i]; };
/* 적은 이름표(id)와 생김새(look)가 다를 수 있다. 사람 호엔하임과 뒤틀린 호엔하임처럼 id가 같은 둘을 섞지 않는다 */
A.foe = (id, G) => { const f = id != 'me' && FOE[id], k = f && f.look; return k == 'origin' && k != id ? A.of(k, G) : k && k != id && L[k] ? L[k] : A.of(id, G); };
const lk = k => k && Slot.im[k] ? Slot.im[k] : null;
/* 그림을 받지 못한 환상체는 종류별 윤곽을 같은 자세표로 움직인다 */
const fr = l => l.frm ? FRM(l.k, l.frm, l.sg, l.gr) : null;
/* 누구의 그림으로 설지 찾는다: 자기 그림, 없으면 같은 사람의 그림. 기본 도트로 인격이나 투영을 입으면 옷 빛깔만 그 소속의 것으로 바꾼다 */
const src = l => { let k = l.k, tn = l.tn || (l.mir && MINE[k] && isBase(k) ? ['#5c7480', '#9fd8e6'] : 0), s = lk(k); if (!s && (k = whose(l.k)) && (s = lk(k)) && isBase(k)) tn = l.k.startsWith('id_') ? [l.c, l.t] : ['#3a4654', l.sg]; if (!s) return (s = fr(l)) && { s, id: l.k + 'frm', cf: {} }; if (!tn || !ART0[k].c) tn = 0; return { s: tn ? l.rg && MINE[k] ? decked(k, s, tn, l.rg) : dye(k, s, tn) : s, id: k + 'v' + Slot.cfg[k].v + (tn || '') + (MINE[k] && l.rg || ''), cf: Slot.cfg[k] }; };
const dyes = new Map(), rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const dye = (k, s, [c, t]) => { const id = k + Slot.cfg[k].v + c + t; if (dyes.has(id)) return dyes.get(id); const im = s.idle, o = mk(im.width, im.height), g = o.getContext('2d'); g.drawImage(im, 0, 0); const q = g.getImageData(0, 0, o.width, o.height), d = q.data, z = im.height / BUS[k].h, [y0, a, b] = BUS[k].c.map(v => v * z), C = rgb(c), T = rgb(t);
  for (let y = Math.ceil(y0); y < o.height; y++) for (let x = Math.ceil(a); x < Math.min(b, o.width); x++) { const p = (y * o.width + x) * 4, R = d[p], G_ = d[p + 1], B = d[p + 2]; if (!d[p + 3]) continue; const hi = Math.max(R, G_, B), lo = Math.min(R, G_, B); let U, m; if (hi > 40 && hi < 100 && hi - lo < 17 && B - G_ < 11) { U = C; m = hi / 62; } else if (R > 105 && G_ < R * .45 && B < R * .5) { U = T; m = R / 185; } else continue; for (let i = 0; i < 3; i++) d[p + i] = Math.min(255, U[i] * m * .88 + d[p + i] * .12); }
  g.putImageData(q, 0, 0); const r = { ...s, idle: o }; o.ax = im.ax; o.fc = im.fc; o.fz = im.fz; dyes.set(id, r); if (dyes.size > 260) dyes.delete(dyes.keys().next().value); return r; };

/* 자리의 차림을 얹은 그림 */
const decks = new Map(), decked = (k, s, tn, f) => { const id = Slot.cfg[k].v + f + tn; if (!decks.has(id)) { const d = dye(k, s, tn); decks.set(id, { ...d, idle: Regal.deck(d.idle, f, ...tn) }); if (decks.size > 160) decks.delete(decks.keys().next().value); } return decks.get(id); };

/* ── 받은 그림 다듬기 ── */
/* 확대된 도트면 원래 칸 크기로 되돌린다 */
const unscale = c => { const w = c.width, h = c.height, d = new Uint32Array(c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data.buffer);
  for (let z = 16; z > 1; z--) { if (w % z || h % z || h / z < 16) continue; let ok = 1; for (let y = 0; y < h && ok; y++) for (let x = 0; x < w; x++) if (d[y * w + x] != d[(y - y % z) * w + x - x % z]) { ok = 0; break; } if (ok) { const o = mk(w / z, h / z), g = o.getContext('2d'); g.imageSmoothingEnabled = false; g.drawImage(c, 0, 0, w / z, h / z); return o; } } return c; };
/* 가장자리에서 이어진 배경만 지우고 빈 테두리를 자른다 */
const cut = (c, tol) => { const w = c.width, h = c.height, im = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h), d = im.data, E = []; for (let i = 0; i < w; i++) E.push(i, (h - 1) * w + i); for (let j = 0; j < h; j++) E.push(j * w, j * w + w - 1);
  if (tol && E.filter(k => d[k * 4 + 3] < 128).length < E.length * .3) { const m = new Map(); for (const k of E) { const q = d[k * 4] >> 4 << 8 | d[k * 4 + 1] >> 4 << 4 | d[k * 4 + 2] >> 4, v = m.get(q) || [0, 0, 0, 0]; v[0]++; for (let a = 0; a < 3; a++) v[a + 1] += d[k * 4 + a]; m.set(q, v); }
    const R = [...m.values()].filter(v => v[0] > E.length * .05).map(v => [v[1] / v[0], v[2] / v[0], v[3] / v[0]]), is = k => d[k * 4 + 3] && R.some(r => (d[k * 4] - r[0]) ** 2 + (d[k * 4 + 1] - r[1]) ** 2 + (d[k * 4 + 2] - r[2]) ** 2 < tol * tol * 3), st = E.filter(is), seen = new Uint8Array(w * h); st.forEach(k => seen[k] = 1);
    while (st.length) { const k = st.pop(), i = k % w; d[k * 4 + 3] = 0; for (const n of [i ? k - 1 : -1, i < w - 1 ? k + 1 : -1, k - w, k + w]) if (n >= 0 && n < w * h && !seen[n] && is(n)) { seen[n] = 1; st.push(n); } } }
  let a = w, b = -1, e = h, f = -1; for (let k = 0; k < w * h; k++) if (d[k * 4 + 3] > 127) { const i = k % w, j = k / w | 0; a = Math.min(a, i); b = Math.max(b, i); e = Math.min(e, j); f = Math.max(f, j); } if (b < 0) return null; const t = mk(w, h); t.getContext('2d').putImageData(im, 0, 0); return Px.crop(t, a, e, b - a + 1, f - e + 1); };
/* 칸마다 가장 많은 색 무리의 평균으로 줄인다. 키를 늘리지는 않는다 */
const down = (c, z) => { if (z <= 1) return c; const W = Math.max(1, Math.round(c.width / z)), H = Math.max(1, Math.round(c.height / z)), d = c.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, c.width, c.height).data, o = mk(W, H), x = o.getContext('2d'), im = x.createImageData(W, H);
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const m = new Map(); let n = 0, on = 0; const x0 = Math.floor(i * z), x1 = Math.min(c.width, Math.max(x0 + 1, Math.floor((i + 1) * z))), y0 = Math.floor(j * z), y1 = Math.min(c.height, Math.max(y0 + 1, Math.floor((j + 1) * z)));
    for (let y = y0; y < y1; y++) for (let q = x0; q < x1; q++) { n++; const p = (y * c.width + q) * 4; if (d[p + 3] < 128) continue; on++; const k = d[p] >> 5 << 6 | d[p + 1] >> 5 << 3 | d[p + 2] >> 5; let v = m.get(k); if (!v) m.set(k, v = [0, 0, 0, 0]); v[0]++; v[1] += d[p]; v[2] += d[p + 1]; v[3] += d[p + 2]; }
    if (!n || on < n * .45) continue; let best = 0, r; for (const v of m.values()) { const l = (v[1] * .3 + v[2] * .59 + v[3] * .11) / v[0], w = v[0] * (l < 60 ? 1.4 : l > 215 ? 1.25 : 1); if (w > best) { best = w; r = v; } } im.data.set([r[1] / r[0], r[2] / r[0], r[3] / r[0], 255], (j * W + i) * 4); }
  x.putImageData(im, 0, 0); return o; };
const load = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = u; });
const toC = i => { const z = Math.min(1, 1400 / Math.max(i.width, i.height)), c = mk(Math.max(1, Math.round(i.width * z)), Math.max(1, Math.round(i.height * z))), g = c.getContext('2d'); g.drawImage(i, 0, 0, c.width, c.height); return c; };
const DEF = k => ({ h: ART0[k] ? ART0[k].h : KEY2.includes(k) ? BUS.me.h : L[k] && L[k].art ? 120 : L[k] && L[k].frm ? 84 + 10 * L[k].gr : Math.round(84 * ((L[k] || {}).z || 1)), bg: 28, flip: 0 });
/* 저장된 원본으로 화면용 그림을 만든다. 배율은 서기 그림 기준이라 동작마다 키가 달라지지 않는다 */
Slot.build = async k => { const r = Slot.raw[k], f = Slot.cfg[k] = { ...DEF(k), ...Slot.cfg[k] }; Slot.im[k] = null; if (r && r.idle) { const o = {}; let z = 0; for (const p of ['idle', 'atk', 'hurt']) if (r[p]) { const c = cut(unscale(toC(await load(r[p]))), f.bg); if (!c) { if (p == 'idle') break; continue; } if (p == 'idle') z = c.height / f.h; /* 서기와 크기가 딴판인 그림은 따로 맞춘다 */ const e = c.height / f.h / z; o[p] = down(c, e > 1.6 || e < .625 ? c.height / f.h : z); } if (o.idle) { if (isBase(k)) { const q = o.idle.height / ART0[k].h; o.idle.ax = ART0[k].x * q; o.idle.fc = ART0[k].f.map(v => v * q); o.idle.fz = q; } Slot.im[k] = o; } }
  f.v = ++Slot.ver; for (const j in L) if (j == k || whose(j) == k) L[j].v = f.v; return !!Slot.im[k]; };

/* ── 자세 ── [밀기x, y, 기울기, 가로, 세로, 쓸 그림] */
const MV_ = { idle0: [0, 0, 0, 1, 1], idle1: [0, 0, 0, 1, .985], wind: [-6, 0, -9, 1, .97], guard: [-3, 0, -4, 1, .95], hurt: [-5, 0, -13, 1, .96, 'hurt'], over: [-2, 0, -6, .97, 1.05], cast: [0, -2, -3, 1, 1.03], stand: [0, 0, 0, 1, 1], iai: [-6, 0, 7, 1.03, .9], hold: [-4, 0, -4, 1, .97], pull: [-8, 0, -11, 1, .97], shup: [-3, 0, -4, 1, .96], aim: [0, 0, 2, 1, .98, 'atk'], leap: [2, -15, 9, 1, 1], run: [3, 0, 15, 1, .97], knee: [-2, 0, 4, 1.04, .78, 'hurt'], slide: [6, 0, -34, 1, .94, 'atk'], rise: [5, -4, -7, 1, 1.05, 'atk'], upper: [5, -5, -8, 1, 1.05, 'atk'], kick: [7, 0, -12, 1, 1, 'atk'], slam: [9, 0, 19, 1.05, .86, 'atk'], down: [8, 0, 17, 1.03, .92, 'atk'] }, HITS = [9, 0, 12, 1.03, .97, 'atk'];
/* 말을 탄 강적: 다리 넷과 뒤로 날리는 옷자락을 따로 움직여 달리게 한다. 자세마다 [다리별 발끝 밀기, 들기], 옷자락 물결 */
const RIG = { erlking: { w: 123, h: 111, y: 83, cape: 33, legs: [[33, 52], [53, 72], [77, 97], [98, 116]], hind: 2 } };
const GAIT = { gal0: [[10, 5], [14, 8], [-14, 9], [-10, 6], 0], gal1: [[3, 0], [8, 0], [2, 11], [7, 13], 1.6], gal2: [[-14, 4], [-9, 1], [10, 7], [15, 4], 3.1], gal3: [[-11, 11], [-15, 8], [4, 0], [9, 2], 4.7], rear: [[4, 0], [6, 0], [3, 14], [9, 17], 2.4], stomp: [[-5, 0], [-2, 0], [2, 0], [6, 0], .8] };
const GO = { run: 'gal2', leap: 'rear', slide: 'gal2', kick: 'rear', slam: 'stomp' };
Object.assign(MV_, { gal0: [0, -7, 1, 1, 1], gal1: [1, -3, -6, 1, 1], gal2: [3, -6, -1, 1.02, 1], gal3: [2, -2, 6, 1, 1], rear: [-6, -5, -25, 1, 1], stomp: [5, 0, 9, 1.02, .97] });
/* 그림을 못 쓰는 때에는 인형이 가까운 자세로 대신한다 */
for (const [k, v] of [['gal0', 'run'], ['gal1', 'wind'], ['gal2', 'run'], ['gal3', 'down'], ['rear', 'over'], ['stomp', 'slam']]) POSE[k] = POSE[v];
const rigged = (im, R, g) => { const w = im.width, h = im.height, q = h / R.h, P = Math.ceil(18 * q), c = mk(w + P * 2, h), a = im.getContext('2d', { willReadFrequently: true }).getImageData(0, 0, w, h).data, x = c.getContext('2d'), o = x.createImageData(c.width, h), y0 = Math.round(R.y * q), len = h - 1 - y0, ph = g[4];
  const put = (i, j, X, Y) => { if (X < 0 || Y < 0 || X >= c.width || Y >= h) return; const k = (j * w + i) * 4; if (!a[k + 3]) return; const m = (Y * c.width + X) * 4; for (let n = 0; n < 4; n++) o.data[m + n] = a[k + n]; };
  const leg = n => { const [l, r] = R.legs[n].map(v => v * q), [s, u] = g[n]; for (let Y = y0; Y < h; Y++) { const L = len - Math.round(u * q), t = (Y - y0) / L; if (t > 1) break; const j = Math.min(h - 1, y0 + Math.round(t * len)), dx = Math.round((s * t * t * .55 + s * t * .45 + (u > 6 ? Math.sign(s || 1) * Math.sin(t * Math.PI) * u * .22 : 0)) * q); for (let i = Math.round(l); i <= r && i < w; i++) put(i, j, i + P + dx, Y); } };
  /* 먼 쪽 다리, 몸통, 가까운 쪽 다리 순서로 덮는다 */
  leg(1); leg(3); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { if (j > y0 && i >= R.cape * q) continue; const e = Math.max(0, 1 - i / (R.cape * q)); put(i, j, i + P, j + Math.round(Math.sin(i / q * .19 + ph) * 3 * e * q)); } leg(0); leg(2);
  x.putImageData(o, 0, 0); c.ax = (im.ax || w / 2) + P; return c; };
const N = 260, F = [120, 214], cache = new Map();
const draw = (s, pose) => { if (s.rig) pose = GO[pose] || pose; const p = MV_[pose] || HITS, im0 = s[p[5]] || s.idle, own = im0 !== s.idle, im = s.rig && !own && GAIT[pose] ? rigged(im0, s.rig, GAIT[pose]) : im0, c = mk(N, N), g = c.getContext('2d'); g.imageSmoothingEnabled = false; g.translate(F[0] + (own ? p[0] * .5 : p[0]), F[1] + p[1]); if (!own) { g.rotate(p[2] * Math.PI / 180); g.scale(p[3], p[4]); } g.scale(s.flip ? -1 : 1, 1); g.drawImage(im, -Math.round(im.ax || im.width / 2), -im.height); c.foot = F; const ih = im.height - (im.pt || 0); c.head = [F[0], F[1] - ih + Math.round(ih * .2)]; return c; };
const get0 = Px.get, foot0 = Px.foot;
/* 왼쪽을 보는 사람은 그릴 때 통째로 뒤집히므로 글자만 미리 뒤집어 둔다 */
const letter = (im, l, rev) => { const c = mk(im.width, im.height), g = c.getContext('2d'); g.drawImage(im, 0, 0); const [x, y] = im.head; g.font = '700 12px Galmuri11,"IBM Plex Sans KR",sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 3; g.strokeStyle = '#0c0914'; g.translate(x + 3, y + 2); if (rev) g.scale(-1, 1); g.strokeText(l.doll, 0, 0); g.fillStyle = Dot.mix(l.lt || l.sg, '#ffffff', l.lt ? .25 : .55); g.fillText(l.doll, 0, 0); c.foot = im.foot; c.head = im.head; return c; };
Px.get = (l, pose = 'idle0', face = 1) => { const s = src(l); if (!s && !l.doll) return get0(l, pose); const q = s ? s.id + '|' + pose : pose + '|' + (face < 0) + JSON.stringify(l); let c = cache.get(q); if (!c) { c = s ? draw({ ...s.s, flip: s.cf.flip, rig: isBase(l.k) && RIG[l.k] }, pose) : letter(get0(l, pose), l, face < 0); cache.set(q, c); if (cache.size > 700) cache.delete(cache.keys().next().value); } return c; };
/* 누르는 자리와 머리 위 표시가 쓰는 키 */
Slot.tall = l => { const s = !l.frm && src(l); return s ? Math.min(116, s.s.idle.height - (s.s.idle.pt || 0)) : 0; };
/* 말을 탄 강적처럼 폭이 넓은 그림은 큰 몸집의 자리를 준다 */
const big0 = A.big; A.big = id => { if (big0(id)) return true; const l = FOE[id] && L[FOE[id].look || id], s = l && !l.frm && src(l); return !!s && s.s.idle.width > 104; };
Px.foot = l => lk(l.k) || l.frm || lk(whose(l.k)) ? F : foot0(l);
const bust0 = A.bust, bs = new Map(); A.bust = (l, cls = '') => { const s = src(l); if (!s && !l.doll) return bust0(l, cls); const q = s ? s.id : JSON.stringify(l); if (!bs.has(q)) { const im = Px.get(l), h = im.head, e = s && s.s.idle, fc = e && e.fc, fz = fc && (e.fz || 1); bs.set(q, (fc ? Px.crop(im, Math.round(F[0] + (s.cf.flip ? -1 : 1) * (fc[0] - e.ax) - 35 * fz - (e.pt ? 18 : 0)), Math.round(F[1] - e.height + fc[1] - 35 * fz - (e.pt ? 26 : 0)), Math.round(70 * fz) + (e.pt ? 44 : 0), Math.round(67 * fz) + (e.pt ? 40 : 0)) : l.frm && !lk(l.k) ? Px.crop(im, F[0] - 46, F[1] - 88, 92, 88) : Px.crop(im, h[0] - 25, h[1] - 24, 50, 48)).toDataURL()); } return `<img class="bust px ${cls}" alt="" src="${bs.get(q)}">`; };

/* ── 보관 ── */
const db = new Promise((ok, no) => { try { const r = indexedDB.open('limbus13_art', 1); r.onupgradeneeded = () => r.result.createObjectStore('a'); r.onsuccess = () => ok(r.result); r.onerror = no; } catch (e) { no(e); } }); db.catch(() => {});
const put = async k => { const d = await db; await new Promise((ok, no) => { const t = d.transaction('a', 'readwrite'), s = t.objectStore('a'); if (Slot.raw[k]) s.put({ raw: Slot.raw[k], cfg: Slot.cfg[k] }, k); else s.delete(k); t.oncomplete = ok; t.onerror = t.onabort = () => no(t.error); }); };
const keep = async k => { try { await put(k); } catch (e) { toast('이 브라우저에는 그림을 보관할 수 없습니다. 창을 닫으면 사라집니다'); } };
Slot.set = async (k, part, url) => { const old = Slot.raw[k] && { ...Slot.raw[k] }; Slot.raw[k] = { ...old, [part]: url }; if (part != 'idle' && !Slot.raw[k].idle) Slot.raw[k].idle = url; let ok = 0; try { ok = await Slot.build(k); } catch (e) {} if (!ok) { if (old) Slot.raw[k] = old; else delete Slot.raw[k]; await Slot.build(k); return 0; } await keep(k); return 1; };
Slot.clear = async k => { delete Slot.raw[k]; delete Slot.cfg[k]; if (BASE(k)) Slot.raw[k] = { idle: BASE(k) }; await Slot.build(k); const r = Slot.raw[k]; delete Slot.raw[k]; await keep(k); if (r) Slot.raw[k] = r; };
Slot.ready = (async () => { await Promise.all([...Object.keys(CREW), ...Object.keys(ART0)].map(k => { Slot.raw[k] = { idle: BASE(k) }; return Slot.build(k).catch(() => Slot.build(k)).catch(() => 0); })); try { const d = await db, s = d.transaction('a').objectStore('a'), all = q => new Promise((ok, no) => { q.onsuccess = () => ok(q.result); q.onerror = no; }), [ks, vs] = await Promise.all([all(s.getAllKeys()), all(s.getAll())]); for (let i = 0; i < ks.length; i++) { Slot.raw[ks[i]] = vs[i].raw; Slot.cfg[ks[i]] = vs[i].cfg; let ok = 0; try { ok = await Slot.build(ks[i]); } catch (e) {} /* 보관된 그림이 깨졌으면 기본 그림으로 선다 */ if (!ok && BASE(ks[i])) { Slot.raw[ks[i]] = { idle: BASE(ks[i]) }; delete Slot.cfg[ks[i]]; try { await Slot.build(ks[i]); } catch (e) {} } } } catch (e) {} if (typeof onTitle != 'undefined' && onTitle && $('#modal').hidden) title(); })();

/* ── 화면 ── */
const read = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result); r.onerror = no; r.readAsDataURL(f); });
/* 파일 이름에서 사람과 동작을 찾는다: 이상.png, 이상_공격.png */
/* 파일 이름에 못 쓰는 물음표·쌍점·빗금과 띄어쓰기는 견줄 때 뺀다 */
const bare = s => s.normalize('NFC').replace(/[^\p{L}\p{N}]/gu, '').toLowerCase();
Slot.match = n => { n = n.normalize('NFC').replace(/\.(png|jpe?g|webp|gif|bmp)$/i, '').replace(/ *\(\d+\)$/, '').trim(); const hit = w => { w = bare(w); return w && (['나', '14번', '나남', '나남성', '14번남', '14번남성'].includes(w) ? 'me' : ['나여', '나여성', '14번여', '14번여성', '나여14번'].includes(w) ? 'mf' : Slot.keys().find(k => bare(Slot.name(k)) == w || /^p[jf]_/.test(k) && bare((k[1] == 'f' ? '나(여) ' : '나 ') + FACTION[k.slice(3)].n) == w || k.toLowerCase() == w)); }, all = hit(n); if (all) return [all, 'idle']; const m = n.match(/^(.*?)[ _-]*(서기|공격|피격)$/), k = m && hit(m[1]); return k && [k, Object.keys(PARTS).find(p => PARTS[p] == m[2])]; };
let q = '', only = 0, back = null;
/* 분류. 칸이 육백 개를 넘으므로 고른 분류만 만들고, 얼굴은 조금씩 채운다 */
Slot.GROUP = { 수감자: k => !!MINE[k] || KEY2.includes(k) || !!SINNER[k], '수감자의 인격': k => /^id_/.test(k), '14번의 인격': k => /^pj_/.test(k), '14번의 인격 (여성)': k => /^pf_/.test(k), 인물: k => !!PPL[k] || !!ONLY[k] || k == 'dante', '적과 강적': k => !/^(ab|gs|se|or|pc)_/.test(k), 'ZAYIN · TETH': k => /^ab_/.test(k) && !ABNO[k.slice(3)].tool && ABNO[k.slice(3)].g < 2, 'HE': k => /^ab_/.test(k) && !ABNO[k.slice(3)].tool && ABNO[k.slice(3)].g == 2, 'WAW · ALEPH': k => /^ab_/.test(k) && !ABNO[k.slice(3)].tool, 도구형: k => /^ab_/.test(k), '도서관 손님': k => /^gs_/.test(k), '세피라 · 시련 · 죄종': () => true };
Slot.group = k => Object.keys(Slot.GROUP).find(g => Slot.GROUP[g](k));
let grp = '수감자', tick = 0;
/* 목록과 미리보기의 나는 투영이나 조립한 모습이 아니라 그 칸의 그림이다 */
const ofk = k => MINE[k] ? A.me({ ...((G && G.look) || LOOK0), sex: k == 'mf' ? 1 : 0 }) : A.look[k] && SINNER[k] ? A.look[k] : A.of(k, G);
const fill = () => { const my = ++tick, step = () => { if (my != tick) return; const l = [...document.querySelectorAll('#artlist .pic:empty')].slice(0, 10); for (const e of l) e.innerHTML = A.bust(ofk(e.dataset.k)); if (l.length) setTimeout(step, 0); }; step(); };
const list = () => { const seen = {}, ks = Slot.keys().filter(k => (q ? Slot.name(k).includes(q) : Slot.group(k) == grp) && (!only || !lk(k)) && !seen[Slot.name(k)] && (seen[Slot.name(k)] = 1)); setTimeout(fill, 0); return ks.map(k => `<button data-m="e" data-v="${k}"><span class="pic" data-k="${k}" style="--k:${(L[k] || {}).sg || '#c0a060'}"></span><b>${esc(Slot.name(k))}</b><small>${lk(k) ? BASE(k) && Slot.raw[k]?.idle == BASE(k) ? '기본 도트' : '넣음' : '비어 있음'}</small></button>`).join('') || '<p>찾는 사람이 없습니다.</p>'; };
Slot.open = b => { if (b) back = b; modal(`<h2>그림 바꾸기</h2><p class="small">직접 그렸거나 사용 허락을 받은 그림을 넣어 주세요. 이 기기에만 저장되고, 저장 코드에는 담기지 않습니다. 오른쪽을 보는 전신 그림이 알맞습니다.</p><label class="drop" id="many"><input type="file" accept="image/*" multiple><b>여러 장 한꺼번에 넣기</b><span class="small">파일 이름으로 찾습니다. 예: 도버.png, 도버_공격.png, 도버_피격.png</span></label><p class="small" id="mres" role="status"></p><div class="row" style="margin:12px 0"><input id="sq" value="${esc(q)}" placeholder="이름 찾기" aria-label="이름 찾기" style="flex:1"><button data-m="o" class="${only ? 'on' : ''}" aria-pressed="${!!only}">빈 사람만</button></div><div class="sw" style="margin-bottom:12px">${Object.keys(Slot.GROUP).map(g => { const n = new Set(Slot.keys().filter(k => Slot.group(k) == g).map(Slot.name)); return `<button data-m="g" data-v="${g}" class="${!q && g == grp ? 'on' : ''}">${g} ${n.size}</button>`; }).join('')}</div><div class="crew artlist" id="artlist">${list()}</div><div class="foot"><button data-m="b">닫기</button></div>`, { g: v => { grp = v; q = ''; Slot.open(); }, e: k => edit(k), o: () => { only = !only; Slot.open(); }, b: () => { close_(); if (back) back(); } }, { hold: 1 });
  $('#sq').oninput = e => { q = e.target.value.trim(); $('#artlist').innerHTML = list(); }; const go = async fs => { let ok = 0; const no = []; for (const f of fs) { const m = Slot.match(f.name); if (!m) { no.push(f.name); continue; } $('#mres') && ($('#mres').textContent = `${Slot.name(m[0])} 맞추는 중`); try { const u = await read(f); let s = 0; /* 같은 이름의 적과 인물은 함께 바꾼다 */ for (const k of Slot.keys()) if (Slot.name(k) == Slot.name(m[0]) && await Slot.set(k, m[1], u)) s = 1; if (s) ok++; else no.push(f.name); } catch (e) { no.push(f.name); } } if (!$('#artlist')) return; $('#artlist').innerHTML = list(); $('#mres').textContent = `${ok}장을 넣었습니다.${no.length ? ` 넣지 못한 파일: ${no.join(', ')}` : ''}`; };
  const d = $('#many'); d.querySelector('input').onchange = e => { go([...e.target.files]); e.target.value = ''; }; d.ondragover = e => e.preventDefault(); d.ondrop = e => { e.preventDefault(); go([...e.dataTransfer.files]); }; };
const SHOW = ['idle0', 'idle1', 'wind', 'hit', 'down', 'hurt', 'guard'];
const edit = k => { const f = { ...DEF(k), ...Slot.cfg[k] }, has = !!lk(k), r = Slot.raw[k] || {}; modal(`<h2>${esc(Slot.name(k))}</h2><div class="sprev"><canvas id="sp" width="150" height="130"></canvas></div><div class="fork">${Object.entries(PARTS).map(([p, n]) => `<label class="drop"><input type="file" accept="image/*" data-p="${p}"><b>${n}</b><span class="small">${r[p] ? '바꾸기' : p == 'idle' ? '먼저 넣어 주세요' : '없으면 서기 그림을 움직입니다'}</span></label>`).join('')}</div><p class="small" id="mres" role="status"></p>${has ? `<label class="rg">키 <output id="oh">${f.h}</output><input id="ih" type="range" min="40" max="150" value="${f.h}"></label><label class="rg">배경 지우기 <output id="ob">${f.bg}</output><input id="ib" type="range" min="0" max="100" value="${f.bg}"></label>` : ''}<div class="foot">${has ? '<button data-m="f">좌우 뒤집기</button><button data-m="r">그림 빼기</button>' : ''}<button data-m="l">목록으로</button></div>`, { f: async () => { Slot.cfg[k].flip = Slot.cfg[k].flip ? 0 : 1; await Slot.build(k); await keep(k); edit(k); }, r: async () => { for (const j of Slot.keys()) if (j == k || Slot.name(j) == Slot.name(k)) await Slot.clear(j); edit(k); }, l: () => Slot.open() }, { hold: 1 });
  const cv = $('#sp'), x = cv.getContext('2d'); let i = 0; const step = () => { if (!cv.isConnected) return; const l = ofk(k), im = Px.get(l, SHOW[i++ % SHOW.length]), [a, b] = Px.foot(l); x.clearRect(0, 0, 150, 130); x.drawImage(im, 66 - a, 124 - b); setTimeout(step, 520); }; step();
  document.querySelectorAll('.dlg [data-p]').forEach(e => e.onchange = async () => { const file = e.files[0]; if (!file) return; $('#mres').textContent = '맞추는 중'; let ok = 0; try { const u = await read(file); for (const j of Slot.keys()) if (j == k || Slot.name(j) == Slot.name(k)) ok = await Slot.set(j, e.dataset.p, u) || ok; } catch (_) {} if (!$('#sp')) return; edit(k); if (!ok) $('#mres').textContent = '이 그림은 쓸 수 없습니다. PNG나 JPG인지, 배경과 인물 색이 너무 비슷하지 않은지 확인해 주세요.'; });
  let tm; for (const [id, o, p] of [['#ih', '#oh', 'h'], ['#ib', '#ob', 'bg']]) if ($(id)) $(id).oninput = e => { const old = Slot.cfg[k][p]; $(o).textContent = e.target.value; clearTimeout(tm); tm = setTimeout(async () => { Slot.cfg[k][p] = +$(id).value; if (!await Slot.build(k)) { Slot.cfg[k][p] = old; await Slot.build(k); $(id) && ($(id).value = old, $(o).textContent = old); toast('그림이 전부 지워져 되돌렸습니다'); } await keep(k); }, 160); }; };
}
