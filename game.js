import * as I from './ilerleme.js?v=7'; import { tanit } from './ek.js?v=7';
/* Kazan Kepçe — kepçeyi daldır, aç canavarları doyur. Tek dosya, bağımlılık yok. */
(() => {
'use strict';
const $ = i => document.getElementById(i), W = 420, TAU = Math.PI * 2;
const cl = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x, lerp = (a, b, k) => a + (b - a) * k, rnd = (a = 1, b) => b === undefined ? Math.random() * a : a + Math.random() * (b - a), pick = a => a[Math.random() * a.length | 0];
const eo = x => 1 - Math.pow(1 - cl(x), 3), bk = x => { x = cl(x); return 1 + 2.7 * Math.pow(x - 1, 3) + 1.7 * Math.pow(x - 1, 2); };

/* ---------- veriler ---------- */
const ING = {
  nohut:  { ad: 'Nohut',  r: 8.6, d: 1 },
  kofte:  { ad: 'Köfte',  r: 14,  d: 6 },
  biber:  { ad: 'Biber',  r: 12,  d: 2 },
  limon:  { ad: 'Limon',  r: 12,  d: 3 },
  sogan:  { ad: 'Soğan',  r: 13,  d: 2 },
  yogurt: { ad: 'Yoğurt', r: 12.5, d: 1 },
  altin:  { ad: 'Altın',  r: 10,  d: 0 },
  tas:    { ad: 'Taş',    r: 15,  d: 0 }
};
const FAV = ['kofte', 'biber', 'limon', 'sogan'];
const MON = {
  cimcime: { ad: 'Cimcime', hp: 1, v: 17, w: 40, h: 38, c: '#8FE388', c2: '#4FA85A', at: 3, g: 2 },
  obur:    { ad: 'Obur', hp: 2.7, v: 10, w: 58, h: 60, c: '#FF9E7A', c2: '#C65A45', at: 6, g: 4 },
  pirpir:  { ad: 'Pırpır', hp: .8, v: 25, w: 38, h: 34, c: '#C9A2FF', c2: '#7C56C9', at: 3, g: 3, fly: 1 },
  kabuk:   { ad: 'Kabuk', hp: 1.9, v: 11, w: 54, h: 46, c: '#7FD6E8', c2: '#3B8DA8', at: 5, g: 4, shell: 1 },
  dev:     { ad: 'Koca Aç', hp: 1, v: 6.5, w: 104, h: 112, c: '#FFD166', c2: '#C78A25', at: 12, g: 30, boss: 1 }
};
const CH = [
  { ad: 'Mahalle Lokantası', alt: '10 öğün', mul: 1, n: 10, sky: ['#14324A', '#2C6E7A'], far: '#1B4657', ground: '#C98B5A', tas: 0 },
  { ad: 'Saray Mutfağı', alt: '10 öğün, taşlı kazan', mul: 1.45, n: 10, sky: ['#2A1747', '#7A3E86'], far: '#41235F', ground: '#D9A05B', tas: 4 },
  { ad: 'Ejder Yaylası', alt: '10 öğün, çok aç', mul: 2, n: 10, sky: ['#3B1018', '#B4492E'], far: '#5A1D22', ground: '#B9694A', tas: 6 },
  { ad: 'Sonsuz Sofra', alt: 'Nereye kadar?', mul: 1.4, n: 1e9, sky: ['#0E1F2B', '#3C5F4A'], far: '#1A3A35', ground: '#B99A62', tas: 4 }
];
const UP = {
  boy:    { ad: 'Koca Kepçe', ik: 'kepce', d: 'Kepçen %9 büyür, daha çok malzeme alır.' },
  hiz:    { ad: 'Çifte Daldırış', ik: 'hiz', d: 'Her 4 turda bir ikinci kez daldırırsın. Seviye arttıkça sıklaşır.' },
  nohut:  { ad: 'Tereyağlı Nohut', ik: 'nohut', d: 'Her nohut %45 daha çok doyurur.' },
  kofte:  { ad: 'Köfte Günü', ik: 'kofte', d: 'Kazana 4 köfte daha eklenir.' },
  biber:  { ad: 'Acı Sos', ik: 'biber', d: '3 biber daha. Acının etkisi %50 artar.' },
  limon:  { ad: 'Bol Limon', ik: 'limon', d: '2 limon daha. Limon bir canavara daha seker.' },
  sogan:  { ad: 'Gözyaşı', ik: 'sogan', d: '2 soğan daha. Soğan bir canavarı daha ağlatır.' },
  yogurt: { ad: 'Ev Yoğurdu', ik: 'yogurt', d: '2 yoğurt daha. Her biri tezgâhı 3 fazla onarır.' },
  altin:  { ad: 'Bahşiş', ik: 'altin', d: 'Kazandığın altın %40 artar.' },
  usta:   { ad: 'Usta Eli', ik: 'yildiz', d: '%10 şansla malzeme 3 kat doyurur.' },
  cirak:  { ad: 'Çırak', ik: 'cirak', d: 'Her turda küçük bir kepçe de seninle dalar.' },
  tezgah: { ad: 'Sağlam Tezgâh', ik: 'kalp', d: 'Tezgâh canı 20 artar ve 20 onarılır.' },
  favori: { ad: 'Damak Tadı', ik: 'balon', d: 'Sevdiği malzeme 1 kat daha fazla doyurur.' }
};
const META = {
  boy:    { ad: 'Kepçe boyu', ik: 'kepce', d: l => `+%${String(l * 1.5).replace('.', ',')} büyüklük` },
  guc:    { ad: 'Aşçılık', ik: 'yildiz', d: l => `+%${l * 9} doyurma` },
  tezgah: { ad: 'Tezgâh', ik: 'kalp', d: l => `+${l * 8} can` },
  altin:  { ad: 'Müşteri memnuniyeti', ik: 'altin', d: l => `+%${l * 8} altın` }
}, MMAX = 15, cost = l => Math.round(25 * Math.pow(1.42, l) / 5) * 5;

/* ---------- kayıt ---------- */
const KEY = 'kazan-kepce-1', S = Object.assign({ gold: 0, meta: {}, open: 1, best: [0, 0, 0, 0], fed: 0, runs: 0, mute: 0, seen: 0, x2: 0 }, (() => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) { return {}; } })());
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (_) {} }, ml = k => S.meta[k] || 0;
let MD = null; const me = k => MD ? MD.meta[k] || 0 : ml(k) + I.yet(k); // moddayken geliştirmeler geçici

/* ---------- ses ---------- */
let AC = null, OUT = null;
function audio() { if (AC || S.mute) { if (AC && AC.state === 'suspended') AC.resume(); return; } try { AC = new (window.AudioContext || window.webkitAudioContext)(); OUT = AC.createGain(); OUT.gain.value = .5; const c = AC.createDynamicsCompressor(); OUT.connect(c); c.connect(AC.destination); } catch (_) {} }
function tone(f, d, v = .2, type = 'sine', f2, at = 0) { if (!AC || S.mute) return; const t = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .008); g.gain.exponentialRampToValueAtTime(.0008, t + d); o.connect(g); g.connect(OUT); o.start(t); o.stop(t + d + .02); }
let NB = null;
function noise(d, v, f, q = 1, f2) { if (!AC || S.mute) return; if (!NB) { NB = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const a = NB.getChannelData(0); for (let i = 0; i < a.length; i++) a[i] = Math.random() * 2 - 1; } const t = AC.currentTime, s = AC.createBufferSource(), b = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = NB; s.loop = true; b.type = 'bandpass'; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); b.Q.value = q; g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(b); b.connect(g); g.connect(OUT); s.start(t, Math.random()); s.stop(t + d); }
const PEN = [0, 2, 4, 7, 9, 12, 14, 16, 19, 21, 24];
const snd = {
  dip() { noise(.28, .3, 900, .8, 260); tone(300, .2, .14, 'sine', 120); }, scoop() { tone(180, .16, .2, 'sine', 420); noise(.12, .14, 1400, 1); },
  thr(i) { tone(392 * Math.pow(2, PEN[Math.min(i, 10)] / 12), .13, .11, 'triangle'); }, eat() { noise(.06, .16, rnd(500, 800), 2); tone(rnd(150, 190), .07, .12, 'square', 90); },
  full() { tone(130, .28, .16, 'sawtooth', 70); [0, 4, 7].forEach((n, i) => tone(523 * Math.pow(2, n / 12), .22, .1, 'triangle', 0, .12 + i * .06)); }, coin() { tone(1180, .07, .08, 'square'); tone(1570, .16, .08, 'square', 0, .06); },
  hit() { noise(.16, .4, 220, 1); tone(110, .2, .3, 'square', 50); }, up() { [0, 4, 7, 12].forEach((n, i) => tone(440 * Math.pow(2, n / 12), .25, .12, 'triangle', 0, i * .07)); }, combo() { [0, 7, 12, 16].forEach((n, i) => tone(523 * Math.pow(2, n / 12), .3, .12, 'triangle', 0, i * .05)); },
  lose() { [7, 4, 0, -5].forEach((n, i) => tone(330 * Math.pow(2, n / 12), .4, .16, 'triangle', 0, i * .17)); }, win() { [0, 4, 7, 12, 16, 19].forEach((n, i) => tone(440 * Math.pow(2, n / 12), .5, .14, 'triangle', 0, i * .1)); }, boss() { tone(70, .9, .3, 'sawtooth', 45); noise(.7, .2, 160, 1); }, tap() { tone(640, .06, .08, 'triangle'); }
};

/* ---------- ekran + düzen ---------- */
const cv = $('cv'), g = cv.getContext('2d'); let H = 800, SC = 1, SH = 270, PT = 330, PB = 770; const X0 = 24, X1 = W - 24, COR = 118;
function layout() { const b = $('app').getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, matchMedia('(pointer:coarse)').matches ? 1.7 : 2); H = W * b.height / b.width; SC = b.width * dpr / W; cv.width = Math.round(b.width * dpr); cv.height = Math.round(b.height * dpr); const old = PB; SH = cl(H * .35, 208, 320); PT = SH + 104; PB = H - 34; for (const p of balls) { p.y += PB - old; p.py += PB - old; } for (const l of ladles) if (l.st === 'idle') l.y = SH + 24 + l.R; bgC = null; $('app').style.setProperty('--u', b.width / W + 'px'); }
let bgC = null;

/* ---------- çizimler: malzemeler ---------- */
const SPR = {};
function spr(k, r, draw) { const z = 4, c = document.createElement('canvas'), m = r * 1.35; c.width = c.height = Math.ceil(m * 2 * z); const x = c.getContext('2d'); x.scale(z, z); x.translate(m, m); x.lineJoin = x.lineCap = 'round'; draw(x, r); SPR[k] = { c, m }; }
const INK = '#2B1420';
function ball(x, r, a, b, ink = INK, lw = 1.8) { const q = x.createRadialGradient(-r * .35, -r * .4, r * .1, 0, 0, r * 1.05); q.addColorStop(0, a); q.addColorStop(1, b); x.beginPath(); x.arc(0, 0, r - lw / 2, 0, TAU); x.fillStyle = q; x.fill(); x.lineWidth = lw; x.strokeStyle = ink; x.stroke(); }
const shine = (x, r) => { x.fillStyle = 'rgba(255,255,255,.65)'; x.beginPath(); x.ellipse(-r * .36, -r * .42, r * .24, r * .14, -.7, 0, TAU); x.fill(); };
spr('nohut', ING.nohut.r, (x, r) => { ball(x, r, '#FFF1C9', '#E3B562', '#8A5A22', 1.4); x.strokeStyle = 'rgba(138,90,34,.5)'; x.lineWidth = 1.2; x.beginPath(); x.arc(r * .75, r * .1, r * .75, 2.4, 3.9); x.stroke(); shine(x, r); });
spr('kofte', 14, (x, r) => { ball(x, r, '#C4754A', '#7A3A22'); x.strokeStyle = '#4A1F14'; x.lineWidth = 2; for (const k of [-.45, .05, .55]) { x.beginPath(); x.moveTo(-r * .55, r * (k + .22)); x.lineTo(r * .55, r * (k - .22)); x.stroke(); } shine(x, r); });
spr('biber', 12, (x, r) => { x.rotate(.5); x.beginPath(); x.moveTo(-r * .7, -r * .75); x.bezierCurveTo(r * 1.1, -r * 1.05, r * 1.0, r * .5, -r * .1, r * 1.12); x.bezierCurveTo(r * .1, r * .2, -r * .2, -r * .05, -r * .85, -r * .15); x.closePath(); const q = x.createLinearGradient(-r, -r, r, r); q.addColorStop(0, '#FF6A4D'); q.addColorStop(1, '#C41230'); x.fillStyle = q; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke(); x.strokeStyle = '#3E8E41'; x.lineWidth = 3.4; x.beginPath(); x.moveTo(-r * .75, -r * .5); x.lineTo(-r * 1.02, -r * .95); x.stroke(); });
spr('limon', 12, (x, r) => { ball(x, r, '#FFF9A8', '#F2CB05'); x.fillStyle = '#FFFBD6'; x.beginPath(); x.arc(0, 0, r * .66, 0, TAU); x.fill(); x.fillStyle = '#FFE04A'; for (let i = 0; i < 6; i++) { x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, r * .58, i * TAU / 6 + .1, (i + 1) * TAU / 6 - .1); x.closePath(); x.fill(); } });
spr('sogan', 13, (x, r) => { x.beginPath(); x.moveTo(0, -r * 1.15); x.bezierCurveTo(r * .25, -r * .7, r * 1.02, -r * .6, r * .95, r * .15); x.bezierCurveTo(r * .9, r * .95, -r * .9, r * .95, -r * .95, r * .15); x.bezierCurveTo(-r * 1.02, -r * .6, -r * .25, -r * .7, 0, -r * 1.15); const q = x.createRadialGradient(-r * .3, -r * .2, 1, 0, 0, r * 1.1); q.addColorStop(0, '#F7D9FF'); q.addColorStop(1, '#9B4FC0'); x.fillStyle = q; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke(); x.strokeStyle = 'rgba(90,30,120,.55)'; x.lineWidth = 1.3; for (const k of [-.5, 0, .5]) { x.beginPath(); x.moveTo(k * r * .3, -r * .75); x.quadraticCurveTo(k * r * 1.7, 0, k * r * .5, r * .7); x.stroke(); } });
spr('yogurt', 12.5, (x, r) => { x.beginPath(); x.moveTo(-r * .95, -r * .3); x.lineTo(r * .95, -r * .3); x.quadraticCurveTo(r * .85, r * .95, 0, r * .95); x.quadraticCurveTo(-r * .85, r * .95, -r * .95, -r * .3); x.fillStyle = '#4AA3DF'; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke(); x.beginPath(); x.ellipse(0, -r * .35, r * .95, r * .45, 0, 0, TAU); x.fillStyle = '#fff'; x.fill(); x.stroke(); x.fillStyle = '#FF5A6E'; x.beginPath(); x.moveTo(0, r * .62); x.bezierCurveTo(-r * .6, r * .2, -r * .3, -.1 * r, 0, r * .22); x.bezierCurveTo(r * .3, -.1 * r, r * .6, r * .2, 0, r * .62); x.fill(); });
spr('altin', 10, (x, r) => { ball(x, r, '#FFF0A0', '#F0A81C', '#7A4A08'); x.strokeStyle = '#A86A0C'; x.lineWidth = 1.5; x.beginPath(); x.arc(0, 0, r * .58, 0, TAU); x.stroke(); shine(x, r); });
spr('tas', 15, (x, r) => { x.beginPath(); for (let i = 0; i < 8; i++) { const a = i * TAU / 8 + .2, q = r * (i % 2 ? .86 : 1); x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); const q = x.createLinearGradient(-r, -r, r, r); q.addColorStop(0, '#A9B0BC'); q.addColorStop(1, '#59616F'); x.fillStyle = q; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke(); });
spr('kepce', 14, (x, r) => { x.strokeStyle = INK; x.lineWidth = 6; x.beginPath(); x.moveTo(r * .55, r * .1); x.lineTo(r * .85, -r * 1.05); x.stroke(); x.strokeStyle = '#E9C48F'; x.lineWidth = 3; x.stroke(); x.beginPath(); x.arc(-r * .1, r * .1, r * .8, 0, Math.PI); x.closePath(); x.fillStyle = '#E9A24A'; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke(); });
spr('hiz', 14, (x, r) => { x.beginPath(); x.moveTo(r * .2, -r); x.lineTo(-r * .7, r * .15); x.lineTo(-r * .05, r * .15); x.lineTo(-r * .25, r); x.lineTo(r * .75, -r * .25); x.lineTo(r * .08, -r * .25); x.closePath(); x.fillStyle = '#5BD1FF'; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke(); });
spr('yildiz', 14, (x, r) => { x.beginPath(); for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r * .46 : r; x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fillStyle = '#FFD84D'; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke(); });
spr('kalp', 14, (x, r) => { x.beginPath(); x.moveTo(0, r * .95); x.bezierCurveTo(-r * 1.6, -r * .1, -r * .7, -r * 1.25, 0, -r * .4); x.bezierCurveTo(r * .7, -r * 1.25, r * 1.6, -r * .1, 0, r * .95); x.fillStyle = '#FF5A6E'; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke(); });
spr('balon', 14, (x, r) => { x.beginPath(); x.roundRect(-r, -r * .9, r * 2, r * 1.4, r * .5); x.fillStyle = '#fff'; x.fill(); x.strokeStyle = INK; x.lineWidth = 1.8; x.stroke(); x.beginPath(); x.moveTo(-r * .3, r * .45); x.lineTo(-r * .45, r); x.lineTo(r * .2, r * .45); x.fillStyle = '#fff'; x.fill(); x.stroke(); x.drawImage(SPR.kalp.c, -r * .5, -r * .75, r, r); });
spr('cirak', 14, (x, r) => { ball(x, r * .8, '#FFE0C2', '#E8A878'); x.fillStyle = '#fff'; x.beginPath(); x.roundRect(-r * .6, -r * 1.05, r * 1.2, r * .55, 4); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.6; x.stroke(); x.fillStyle = INK; for (const s of [-1, 1]) { x.beginPath(); x.arc(s * r * .28, r * .02, 1.7, 0, TAU); x.fill(); } x.beginPath(); x.arc(0, r * .2, r * .28, .2, Math.PI - .2); x.stroke(); });
const icon = (k, cls = '') => `<img class="${cls}" alt="" src="${SPR[k].u || (SPR[k].u = SPR[k].c.toDataURL())}">`;
function put(k, x, y, s = 1, a = 0, al = 1) { const q = SPR[k]; g.save(); g.translate(x, y); if (a) g.rotate(a); g.globalAlpha *= al; const m = q.m * s; g.drawImage(q.c, -m, -m, m * 2, m * 2); g.restore(); }

/* ---------- fizik: daireler ---------- */
const balls = [];
function inside(p, r, k = 1) { if (p.x < X0 + r) p.x += (X0 + r - p.x) * k; if (p.x > X1 - r) p.x += (X1 - r - p.x) * k; if (p.y > PB - r) p.y = PB - r; if (p.y > PB - COR) { const cx = p.x < X0 + COR ? X0 + COR : p.x > X1 - COR ? X1 - COR : 0; if (cx) { const dx = p.x - cx, dy = p.y - (PB - COR), d = Math.hypot(dx, dy); if (d > COR - r) { const q = (COR - r) / d; p.x = cx + dx * q; p.y = PB - COR + dy * q; } } } }
function mk(t, x, y) { const r = ING[t].r; return { t, r, x, y, px: x, py: y, vx: 0, vy: 0, a: rnd(TAU), l: 0, im: t === 'tas' ? .35 : r > 11 ? .75 : 1 }; }
const CELL = 32, grid = new Map();
const liq = () => PB - (PB - PT) * .62;
function phys(dt) {
  const L = liq(); for (const p of balls) { p.vy += 980 * dt * (p.y > L ? .55 : 1); const k = Math.exp(-dt * (p.y > L ? 3.2 : .4)); p.vx *= k; p.vy *= k; p.px = p.x; p.py = p.y; p.x += p.vx * dt; p.y += p.vy * dt; }
  for (let it = 0; it < 4; it++) {
    grid.clear(); for (const p of balls) { const c = (p.x / CELL | 0) + (p.y / CELL | 0) * 64; let q = grid.get(c); if (!q) grid.set(c, q = []); q.push(p); }
    for (const [c, q] of grid) for (const o of [0, 1, 63, 64, 65]) { const z = o ? grid.get(c + o) : q; if (!z) continue; for (let i = 0; i < q.length; i++) for (let j = o ? 0 : i + 1; j < z.length; j++) { const a = q[i], b = z[j], dx = b.x - a.x, dy = b.y - a.y, R = a.r + b.r, d2 = dx * dx + dy * dy; if (d2 < R * R && d2 > 1e-6) { const d = Math.sqrt(d2), m = (R - d) / d * .92, s = a.im + b.im, ka = a.im / s * m, kb = b.im / s * m; a.x -= dx * ka; a.y -= dy * ka; b.x += dx * kb; b.y += dy * kb; } } }
    for (const l of ladles) { const R = l.R, h = l.h, open = l.st === 'down' || l.st === 'close', fl = l.st === 'down' ? 1e9 : l.st === 'close' ? h + 12 * (1 - l.k) : h;
      for (const p of balls) { const dx = p.x - l.x, dy = p.y - l.y; if (dx > R + 30 || dx < -R - 30 || dy < -R - 30 || dy > h + 40) { if (p.l === l && open) p.l = 0; continue; }
        if (p.l === l) { if (dy < 0) { const m = R - p.r, d = Math.hypot(dx, dy); if (d > m) { p.x = l.x + dx / d * m; p.y = l.y + dy / d * m; } } else { const m = R - p.r; if (dx > m) p.x = l.x + m; else if (dx < -m) p.x = l.x - m; if (l.st === 'down' && dy > h + p.r * .6) p.l = 0; } if (p.y > l.y + fl - p.r) p.y = l.y + fl - p.r; }
        else if (dy < 0) { const m = R + p.r + 3, d = Math.hypot(dx, dy) || 1; if (d < m) { p.x = l.x + dx / d * m; p.y = l.y + dy / d * m; } }
        else if (l.st === 'down' && dy < h && Math.abs(dx) < R) p.l = l;
        else if (dy < h) { const m = R + p.r + 3; if (Math.abs(dx) < m) p.x = l.x + (dx < 0 ? -m : m); }
        else if (!open && dy < h + p.r && Math.abs(dx) < R) p.y = l.y + h + p.r; } }
    for (const p of balls) if (p.y > PT - 30 || p.l === 0) inside(p, p.r);
  }
  const mv = 900; for (const p of balls) { p.vx = cl((p.x - p.px) / dt, -mv, mv); p.vy = cl((p.y - p.py) / dt, -mv, mv); p.a += p.vx * dt / p.r * .7; }
}

/* ---------- kepçe ---------- */
let ladles = [];
const newL = (main, x) => ({ main, x, y: 0, st: 'idle', want: x, R: 40, h: 30, T: 0, k: 0 });
const restY = l => SH + 24 + l.R, minX = l => X0 + l.R + 4, maxX = l => X1 - l.R - 4;
const floorY = x => { const cx = x < X0 + COR ? X0 + COR : x > X1 - COR ? X1 - COR : x, d = x - cx; return PB - COR + Math.sqrt(Math.max(0, COR * COR - d * d)); };
const deep = l => Math.min(floorY(l.x - l.R - 3), floorY(l.x + l.R + 3)) - l.h - 3;
const full = l => { let a = 0; for (const p of balls) if (p.l === l) a += p.r * p.r * Math.PI; return a / (Math.PI * l.R * l.R / 2 + 2 * l.R * l.h); };
function drop(x) { if (!run || run.st !== 'play' || run.ph !== 'aim') return false; const l = ladles[0]; l.want = cl(x, minX(l), maxX(l)); run.ph = 'dip'; run.left--; run.dips++; l.st = 'go';
  const c = ladles[1]; if (c) { const gap = l.R + c.R + 14, o = []; for (let i = 0; i < 12; i++) { const q = rnd(minX(c), maxX(c)); if (Math.abs(q - l.want) > gap) o.push(q); } c.want = o.length ? pick(o) : l.want > W / 2 ? minX(c) : maxX(c); c.st = 'go'; } return true; }
function stepL(l, dt) {
  l.T += dt; const cr = !l.main, o = ladles[0];
  if (l.st === 'idle') { l.k = Math.max(0, l.k - dt * 5); l.y += (restY(l) - l.y) * Math.min(1, dt * 14); if (cr) l.want = o.x > W / 2 ? minX(l) : maxX(l); l.x += (cl(l.want, minX(l), maxX(l)) - l.x) * Math.min(1, dt * (cr ? 5 : 16)); }
  else if (l.st === 'go') { l.y = restY(l); l.x += (l.want - l.x) * Math.min(1, dt * 20); if (Math.abs(l.x - l.want) < 1) { l.x = l.want; l.st = 'down'; l.T = 0; l.v = 260; l.wet = 0; if (l.main) snd.dip(); } }
  else if (l.st === 'down') { const f = full(l); l.v = Math.min(760, l.v + 2200 * dt); l.y += l.v * (f > .02 ? .42 : 1) * dt; if (!l.wet && l.y + l.h > liq()) { l.wet = 1; splash(l.x, liq(), 9); } const d = deep(l); if (l.y >= d || f > .66 || l.T > 1.7) { l.y = Math.min(l.y, d); l.st = 'close'; l.T = 0; l.k = 0; if (l.main) snd.scoop(); } }
  else if (l.st === 'close') { l.k = Math.min(1, l.T / .24); if (l.T > .3) { l.st = 'up'; l.T = 0; } }
  else if (l.st === 'up') { l.y -= Math.min(760, 160 + l.T * 2200) * dt; if (l.y <= restY(l)) { l.y = restY(l); l.st = 'idle'; pour(l); } }
}
function pour(l) {
  const got = []; for (let i = balls.length - 1; i >= 0; i--) if (balls[i].l === l) { got.push(balls[i]); balls.splice(i, 1); } for (const p of balls) if (p.l === l) p.l = 0;
  if (!got.length || !run) return; const n = {}; got.forEach(p => n[p.t] = (n[p.t] || 0) + 1); got.sort((a, b) => ING[a.t].d - ING[b.t].d);
  let best = null; for (const k of FAV) if (n[k] >= 3) best = k; run.us = best ? (run.us || 0) + 1 : 0; const uk = Math.min(3, 1.5 + run.us * .5); /* üst üste üçlü: ×2, ×2,5, ×3 */ if (best) { popT(`ÜÇLÜ ${ING[best].ad.toLocaleUpperCase('tr')}! ×${String(uk).replace('.', ',')}`, W / 2, PT + 40, '#FFD84D', 26); snd.combo(); shake = Math.max(shake, 5); }
  got.forEach((p, i) => fly.push({ t: p.t, x: p.x, y: p.y, x0: p.x, y0: p.y, T: -i * .016, m: best === p.t ? uk : 1 }));
}

/* ---------- koşu ---------- */
let run = null, mons = [], fly = [], que = [], proj = [], fx = [], txt = [], shake = 0, aim = null, time = 0, thr = 0, thrI = 0, cook = 0, blink = 0;
const CX = 5; /* yoldaki adım sayısı */
const lv = k => run ? run.up[k] || 0 : 0;
const stock = () => { const t = CH[run.ch].tas; return { kofte: 7 + 4 * lv('kofte'), biber: 4 + 3 * lv('biber'), limon: 3 + 2 * lv('limon'), sogan: 3 + 2 * lv('sogan'), yogurt: 2 + 2 * lv('yogurt'), altin: 5, tas: t ? t + Math.min(6, run.w / 2 | 0) : 0 }; };
const NB_ = () => Math.round(cl((PB - PT) * W / 1050, 95, 165));
function want(init) { const n = {}; for (const p of balls) n[p.t] = (n[p.t] || 0) + 1; const s = stock(), miss = Object.keys(s).filter(k => (n[k] || 0) < s[k]); return miss.length && (init || Math.random() < .3) ? pick(miss) : 'nohut'; }
function fill() { while (balls.length < NB_()) balls.push(mk(want(1), rnd(X0 + 30, X1 - 30), rnd(PT + 40, PB - 60))); balls.sort(() => Math.random() - .5); for (let i = 0; i < 150; i++) phys(1 / 60); }
function start(ch) {
  run = { ch, w: 0, up: { ...MD?.up }, hp: 0, max: MD?.can || 60 + me('tezgah') * 8, gold: 0, fed: 0, dips: 0, st: 'play', spawn: [], T: 0, food: 0 }; run.hp = run.max; mons = []; fly = []; que = []; proj = []; fx = []; txt = []; balls.length = 0; bgC = null; que = []; ladles = [newL(1, W / 2)]; setR(); fill(); S.runs++; save(); wave(); show(null); $('hud').hidden = false; hint(!S.seen2);
}
function setR() { for (const l of ladles) { l.R = (l.main ? 40 : 23) * (1 + .09 * lv('boy')) * (1 + .015 * me('boy')); l.h = l.R * .75; if (!l.y) l.y = restY(l); } if (lv('cirak')) { if (ladles.length < 2) { ladles.push(newL(0, W * .8)); return setR(); } ladles[1].R *= 1 + .16 * (lv('cirak') - 1); ladles[1].h = ladles[1].R * .75; } }
const BAL = [12, 4.4, .85, .25];
function wave() {
  run.w++; run.st = 'play'; run.T = 0; const w = run.w, c = CH[run.ch], base = (BAL[0] + BAL[1] * w + BAL[2] * w * w) * c.mul * (w > 10 ? Math.pow(1.16, w - 10) : 1), boss = w % 5 === 0 || !!MD?.boss, sp = []; const kinds = ['cimcime']; if (w > 1 || run.ch) kinds.push('obur'); if (w > 2 || run.ch) kinds.push('pirpir'); if (w > 3 || run.ch) kinds.push('kabuk');
  const n = boss ? 2 + (w / 5 | 0) : Math.min(9, 3 + Math.floor(w * .34)); if (boss) sp.push({ k: 'dev', hp: base * (w % 10 ? 4.2 : 5) }); for (let i = 0; i < n; i++) { const k = pick(kinds); sp.push({ k, hp: base * MON[k].hp * rnd(.9, 1.1) }); }
  run.spawn = sp; run.ph = 'walk'; run.pt = .5; spawn(run.spawn.shift()); if (!boss && run.spawn.length) spawn(run.spawn.shift(), CX - 2);
run.boss = boss; run.tot = n + (boss ? 1 : 0); popT(boss ? 'KOCA AÇ GELİYOR!' : `${w}. ÖĞÜN`, W / 2, SH * .5, boss ? '#FF6B5B' : '#fff', 34, 1.5); if (boss) snd.boss();
}
const room = (c, e) => { const u = mons.filter(q => q !== e && !q.full && !q.m.boss && q.c === c).map(q => q.sl); return u.includes(0) ? u.includes(1) ? -1 : 1 : 0; };
const cellX = e => 134 + e.c * 54 + (e.m.boss ? 24 : e.sl * 25);
function spawn(s, c = CX - 1) { const m = MON[s.k], sl = m.boss ? 0 : room(c); if (sl < 0) return false; const e = { k: s.k, m, hp: Math.ceil(s.hp), max: Math.ceil(s.hp), x: W + m.w, c, sl, fav: pick(FAV), T: rnd(9), chew: 0, burn: 0, bd: 0, stun: 0, imm: 0, full: 0, sc: 0, zy: m.boss ? -4 : sl ? 6 : -5, n: 0 }; mons.push(e); return true; }
const gy = () => SH - 26, wall = 104;
function feed(e, d, t, m = 1) { if (e.full) return; if (t === e.fav) d *= 2 + lv('favori'); if (e.m.shell && t === 'nohut') d *= .55; d *= m; let cr = 0; if (Math.random() < .1 * lv('usta')) { d *= 3; cr = 1; } e.hp -= d; run.food += d; e.chew = .22; e.sc = 1; if (t) popT((cr ? '★' : '') + Math.max(1, Math.round(d)), e.x + rnd(-10, 10), gy() - e.m.h * (e.m.fly ? 1.7 : 1) - 8, cr ? '#FFD84D' : t === e.fav ? '#8CFF9E' : '#fff', t === e.fav || cr ? 21 : 15, .7); if (e.hp <= 0) { e.full = .001; e.hp = 0; run.fed++; S.fed++; if (e.m.boss) I.say('dev'); gold(e.m.g * (1 + .12 * run.w) * (run.ch === 3 ? 1.4 : 1 + run.ch * .7), e.x, gy() - 30); snd.full(); popT(pick(['Doydum!', 'Eline sağlık!', 'Oh be!', 'Mis gibi!', 'Patladım!']), e.x, gy() - e.m.h - 26, '#FFF3D6', 18, 1.1); for (let i = 0; i < 6; i++) fx.push({ k: 'kalp', x: e.x + rnd(-14, 14), y: gy() - e.m.h * .7, vx: rnd(-50, 50), vy: rnd(-120, -50), T: 0, L: .9, s: .5 }); } }
function gold(n, x, y) { n *= (1 + .4 * lv('altin')) * (1 + .08 * me('altin')); run.gold += n; }
const power = () => 1 + .09 * me('guc');
function landed(p) {
  const e = p.e, b = power(), m = p.m; if (p.t === 'nohut') return feed(e, (1 + .45 * lv('nohut')) * b, 'nohut', m); const d = ING[p.t].d * b; feed(e, d, p.t, m);
  if (p.t === 'biber') { e.burn = 2; e.bd += 3 * b * m * (1 + .5 * lv('biber')); } if (p.t === 'sogan') { cry(e); mons.filter(q => q !== e && !q.full).sort((a, c) => a.x - c.x).slice(0, lv('sogan')).forEach(cry); }
  if (p.t === 'limon' && !p.hop) { const o = mons.filter(q => q !== e && !q.full).sort((a, c) => Math.abs(a.x - e.x) - Math.abs(c.x - e.x)).slice(0, 2 + lv('limon')); o.forEach((q, i) => proj.push({ t: 'limon', e: q, x0: e.x, y0: my(e), T: -i * .05, D: .28, m, hop: 1 })); }
}
const cry = e => { if (!e.imm) e.stun = 1; };
const my = e => gy() + e.zy - e.m.h * (e.m.fly ? 1.35 : .5);
const target = () => { let b = null; for (const e of mons) if (!e.full && (!b || cellX(e) < cellX(b))) b = e; return b; };
function hurt(d) { run.hp -= d; shake = 9; snd.hit(); if (navigator.vibrate) try { navigator.vibrate(30); } catch (_) {} if (run.hp <= 0 && run.st === 'play') { run.hp = 0; end(false); } }
function enemyTurn() {
  for (const e of [...mons].sort((a, b) => a.c - b.c)) { if (e.full) continue; if (e.burn > 0) { e.burn--; feed(e, e.bd, null); popT(Math.round(e.bd), e.x, my(e) - 30, '#FF9A3D', 19, .8); for (let i = 0; i < 5; i++) fx.push({ k: 'alev', x: e.x + rnd(-14, 14), y: my(e) - 6, vx: 0, vy: rnd(-70, -30), T: 0, L: .6, s: 1 }); if (!e.burn) e.bd = 0; if (e.full) continue; }
    if (e.stun) { e.stun = 0; e.imm = 1; continue; } e.imm = 0; e.n++;
    if (e.c > 0) { if (e.m.boss && e.n % 2) continue; for (let i = 0; i < (e.m.fly ? 2 : 1) && e.c > 0; i++) { const sl = e.m.boss ? 0 : room(e.c - 1, e); if (sl < 0) break; e.c--; e.sl = sl; if (!e.m.boss) e.zy = sl ? 6 : -5; } }
    else { e.bite = .3; hurt(Math.round(e.m.at * 1.7 * (1 + .25 * run.ch) * (run.w > 10 ? 1 + (run.w - 10) * .08 : 1))); if (run.st !== 'play') return; }
    if (e.m.boss && run.w % 10 === 0 && e.n % 3 === 0) { for (let j = 0; j < 4; j++) balls.push(mk('tas', rnd(X0 + 60, X1 - 60), PT + 10 - j * 34)); popT('Kazana taş attı!', W / 2, PT + 30, '#FF9E7A', 20, 1.2); snd.boss(); } }
  let k = Math.random() < BAL[3] + run.w * .04 ? 2 : 1; if (run.boss && run.tn % 2) k = 0; if (!mons.some(e => !e.full)) k = Math.max(k, 1); while (k-- > 0 && run.spawn.length) if (spawn(run.spawn[0])) run.spawn.shift(); else break;
  for (const p of balls) if (Math.random() < .5) { p.vy -= rnd(60, 230); p.vx += rnd(-90, 90); } /* kazan fokurdar, malzeme karışır */
}
function myTurn() { run.ph = 'aim'; run.tn = (run.tn || 0) + 1; run.left = 1; const q = lv('hiz'); if (q && run.tn % Math.max(1, 5 - q) === 0) run.left = 2; }
function sim(dt) {
  if (!run) return; for (const l of ladles) stepL(l, dt); phys(dt / 2); phys(dt / 2);
  for (let i = fly.length - 1; i >= 0; i--) { const f = fly[i]; f.T += dt * 4; if (f.T < 0) continue; const u = Math.min(1, f.T), k = u * u * (3 - 2 * u); f.x = lerp(f.x0, 50, k); f.y = lerp(f.y0, gy() - 40, k) - Math.sin(u * Math.PI) * 46; if (u >= 1) { fly.splice(i, 1); if (f.t === 'yogurt') { run.hp = Math.min(run.max, run.hp + 4 + 3 * lv('yogurt')); popT('+' + (4 + 3 * lv('yogurt')), 74, gy() - 74, '#8CFF9E', 18, .8); } else if (f.t === 'altin') { gold(1 + run.w * .12, 0, 0); snd.coin(); } else if (f.t !== 'tas') que.push(f); } }
  if (run.st !== 'play') return; run.T += dt;
  if (run.ph === 'dip') { if (ladles.every(l => l.st === 'idle') && !fly.length) { if (run.left > 0) { run.ph = 'aim'; popT('BİR DAHA DALDIR!', W / 2, PT + 40, '#5BD1FF', 26); snd.combo(); } else { run.ph = 'cook'; run.pt = .12; } } }
  else if (run.ph === 'cook') { if (que.length && !target()) { const n = que.reduce((a, q) => a + ING[q.t].d, 0) * .12; gold(n); popT('Artanlar bahşiş oldu', 120, gy() - 122, '#FFD84D', 16, 1.1); snd.coin(); que = []; } if (!que.length && !proj.length) { run.pt -= dt; if (run.pt <= 0) { if (run.spawn.length || mons.some(e => !e.full)) enemyTurn(); if (run.st !== 'play') return; run.ph = 'walk'; run.pt = .42; } } }
  else if (run.ph === 'walk') { run.pt -= dt; if (run.pt <= 0) myTurn(); }
  thr -= dt; const t = target(); if (run.ph === 'cook' && que.length && thr <= 0 && t) { const n = que.length > 24 ? 2 : 1; for (let i = 0; i < n && que.length; i++) { const q = que.shift(); proj.push({ t: q.t, e: t, x0: 62, y0: gy() - 48, T: 0, D: .16 + t.x / 1700, m: q.m }); } thr = .034; cook = 1; snd.thr(thrI++); } else if (!que.length) thrI = 0;
  for (let i = proj.length - 1; i >= 0; i--) { const p = proj[i]; p.T += dt; if (p.e.full && !p.done) { const z = target(); if (z && !p.hop) p.e = z; } if (p.T >= p.D) { proj.splice(i, 1); if (!p.e.full) { landed(p); if (Math.random() < .5) snd.eat(); } } }
  for (let i = mons.length - 1; i >= 0; i--) { const e = mons[i]; e.T += dt; e.chew = Math.max(0, e.chew - dt); e.sc *= Math.exp(-dt * 9); if (e.full) { e.full += dt; if (e.full > .5) e.x += dt * 120; if (e.full > 1.5) mons.splice(i, 1); continue; }
    if (e.stun && Math.random() < dt * 14) fx.push({ k: 'damla', x: e.x + rnd(-12, 12), y: my(e) - e.m.h * .15, vx: rnd(-20, 20), vy: 30, T: 0, L: .5, s: 1 });
    const tx = cellX(e), dx = tx - e.x; e.mv = Math.abs(dx) > 1.5; e.x += cl(dx, -190 * dt, 190 * dt); e.bite = Math.max(0, (e.bite || 0) - dt);
  }
  run.rf = (run.rf || 0) + dt * 34; while (run.rf > 1) { run.rf--; if (run.ph !== 'dip' && balls.length < NB_()) balls.push(mk(want(), rnd(X0 + 40, X1 - 40), PT + 6)); }
  if (run.ph !== 'dip' && !fly.length && !proj.length && !que.length && !run.spawn.length && !mons.some(e => !e.full)) { run.st = 'clear'; run.T = 0; if (!MD) S.best[run.ch] = Math.max(S.best[run.ch], run.w); I.say('ogun'); if (run.w >= CH[run.ch].n) setTimeout(() => end(true), 900 / speed()); else setTimeout(choose, 850 / speed()); }
}
function choose() { if (!run || run.st !== 'clear') return; run.st = 'pick'; hint(false); const mx = k => k === 'cirak' ? 3 : k === 'boy' || k === 'nohut' ? 5 : 3, pool = Object.keys(UP).filter(k => lv(k) < (run.ch === 3 ? mx(k) + 2 : mx(k))); pool.sort(() => Math.random() - .5); const c = pool.slice(0, 3); if (!c.length) return go(null);
  $('cards').innerHTML = c.map(k => { const n = lv(k); return `<button class="card" data-k="${k}">${icon(UP[k].ik)}<b>${UP[k].ad}</b><span>${UP[k].d}</span><i class="pips">${Array.from({ length: mx(k) }, (_, i) => `<u class="${i < n ? 'on' : i === n ? 'nx' : ''}"></u>`).join('')}</i></button>`; }).join(''); $('pickT').textContent = `${run.w}. öğün bitti`; show('pick'); run.choices = c; }
function go(k) { if (!run || run.st !== 'pick') return; if (k) { run.up[k] = lv(k) + 1; if (k === 'tezgah') { run.max += 20; run.hp += 20; } setR(); snd.up(); } run.hp = Math.min(run.max, run.hp + run.max * .08); show(null); for (const t in stock()) { const need = stock()[t] - balls.filter(p => p.t === t).length; for (let i = 0; i < need; i++) { const j = balls.findIndex(p => p.t === 'nohut' && !p.l); if (j >= 0 && balls.length >= NB_()) balls.splice(j, 1); balls.push(mk(t, rnd(X0 + 40, X1 - 40), PT - 20 - i * 16)); } } wave(); }
function end(win) { if (!run || run.st === 'end') return; run.st = 'end'; const g0 = Math.round((run.gold + (win ? 60 * (1 + run.ch) : 0)) * I.kaz()); I.say('doyur', run.fed); I.say('dal', run.dips); S.gold += g0; let nw = ''; if (win && !MD && run.ch < 3 && S.open < run.ch + 2) { S.open = run.ch + 2; nw = CH[run.ch + 1].ad; } if (win && !MD) I.say('mekan'); save(); win ? snd.win() : snd.lose(); if (MD) { const v = MD.son(run); setTimeout(() => { MD = null; home(); I.modBit(v); }, 900); return; }
  setTimeout(() => { I.oyna(18); $('endT').textContent = win ? 'Herkes doydu!' : run.hp > 0 ? 'Oyun bitti' : 'Tezgâh dağıldı!'; $('endS').textContent = win ? (nw ? `Yeni mekân açıldı: ${nw}` : `${CH[run.ch].ad} tamam. Eline sağlık usta!`) : `${CH[run.ch].ad}, ${run.w}. öğün. Mutfağı güçlendirip tekrar dene.`; $('endF').textContent = run.fed; $('endG').textContent = '+' + g0; $('endD').textContent = run.dips; $('hud').hidden = true; show('over'); }, 700); }

/* ---------- efekt ---------- */
function popT(s, x, y, c, z = 18, L = .9) { if (txt.length > 40) txt.shift(); txt.push({ s, x, y, c, z, T: 0, L }); }
function splash(x, y, n) { for (let i = 0; i < n; i++) fx.push({ k: 'su', x: x + rnd(-16, 16), y, vx: rnd(-70, 70), vy: rnd(-190, -80), T: 0, L: .5, s: rnd(2, 4) }); }
function stepFx(dt) { for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.T += dt; f.x += f.vx * dt; f.y += f.vy * dt; if (f.k === 'su') f.vy += 700 * dt; if (f.T > f.L) fx.splice(i, 1); } for (let i = txt.length - 1; i >= 0; i--) { txt[i].T += dt; if (txt[i].T > txt[i].L) txt.splice(i, 1); } shake *= Math.exp(-dt * 9); cook *= Math.exp(-dt * 8); }

/* ---------- çizim: sahne ---------- */
function bg() {
  bgC = document.createElement('canvas'); bgC.width = cv.width; bgC.height = cv.height; const c = CH[run ? run.ch : 0], x = bgC.getContext('2d'); x.scale(SC, SC); let q = x.createLinearGradient(0, 0, 0, SH); q.addColorStop(0, c.sky[0]); q.addColorStop(1, c.sky[1]); x.fillStyle = q; x.fillRect(0, 0, W, SH + 40);
  let s = 7 + (run ? run.ch * 13 : 0); const R = () => (s = s * 16807 % 2147483647) / 2147483647; x.fillStyle = '#FFF6D8'; for (let i = 0; i < 40; i++) { x.globalAlpha = .2 + R() * .6; x.beginPath(); x.arc(R() * W, R() * SH * .5, .5 + R() * 1, 0, TAU); x.fill(); } x.globalAlpha = 1; x.fillStyle = '#FFF0C4'; x.beginPath(); x.arc(330, 66, 20, 0, TAU); x.fill(); x.fillStyle = c.sky[0]; x.beginPath(); x.arc(339, 60, 18, 0, TAU); x.fill();
  const G = SH - 26; x.fillStyle = c.far; for (let i = 0; i < 9; i++) { const w = 38 + R() * 30, h = 44 + R() * 62, a = i * 52 - 14; x.fillRect(a, G - 26 - h, w, h + 30); x.beginPath(); if (i % 3 === 1) { x.arc(a + w / 2, G - 26 - h, w / 2, Math.PI, 0); } else { x.moveTo(a - 5, G - 26 - h); x.lineTo(a + w / 2, G - 48 - h); x.lineTo(a + w + 5, G - 26 - h); } x.fill(); x.fillStyle = 'rgba(255,205,110,.75)'; for (let j = 0; j < 3; j++) if (R() > .35) x.fillRect(a + 8 + R() * (w - 22), G - 18 - h + j * 24, 7, 10); x.fillStyle = c.far; }
  x.strokeStyle = 'rgba(0,0,0,.45)'; x.lineWidth = 1.6; x.beginPath(); x.moveTo(-5, 74); x.quadraticCurveTo(W * .3, 120, W * .58, 84); x.quadraticCurveTo(W * .8, 116, W + 5, 70); x.stroke(); for (const [a, b, k] of [[46, 93, 0], [112, 104, 1], [180, 100, 2], [282, 95, 0], [350, 95, 1]]) { const z = ['#FF6B4D', '#FFC94D', '#4DC9A8'][k], l = x.createRadialGradient(a, b + 12, 1, a, b + 12, 32); l.addColorStop(0, 'rgba(255,220,140,.55)'); l.addColorStop(1, 'rgba(255,220,140,0)'); x.fillStyle = l; x.fillRect(a - 32, b - 20, 64, 64); x.fillStyle = z; x.beginPath(); x.ellipse(a, b + 12, 8.5, 10.5, 0, 0, TAU); x.fill(); x.strokeStyle = INK; x.lineWidth = 1.5; x.stroke(); }
  q = x.createLinearGradient(0, G - 14, 0, SH + 20); q.addColorStop(0, c.ground); q.addColorStop(1, '#6B3B2A'); x.fillStyle = q; x.fillRect(0, G - 14, W, 60); x.fillStyle = 'rgba(0,0,0,.13)'; for (let i = 0; i < 16; i++) { x.beginPath(); x.ellipse(R() * W, G - 6 + R() * 26, 8 + R() * 12, 2.6, 0, 0, TAU); x.fill(); }
  /* mutfak alt bölüm */ q = x.createLinearGradient(0, SH + 8, 0, H); q.addColorStop(0, '#4A2030'); q.addColorStop(1, '#1E0B16'); x.fillStyle = q; x.fillRect(0, SH + 8, W, H); x.strokeStyle = 'rgba(255,190,140,.07)'; x.lineWidth = 2; for (let r = 0, y = SH + 8; y < H; y += 34, r++) { x.beginPath(); x.moveTo(0, y); x.lineTo(W, y); for (let a = r % 2 ? 0 : 35; a < W; a += 70) { x.moveTo(a, y); x.lineTo(a, y + 34); } x.stroke(); } x.fillStyle = '#8A4B32'; x.fillRect(0, SH + 2, W, 12); x.fillStyle = '#C27A4C'; x.fillRect(0, SH + 2, W, 5); x.fillStyle = INK; x.fillRect(0, SH + 14, W, 2);
  q = x.createRadialGradient(W / 2, H + 10, 10, W / 2, H, 260); q.addColorStop(0, 'rgba(255,140,40,.75)'); q.addColorStop(1, 'rgba(255,90,20,0)'); x.fillStyle = q; x.fillRect(0, H - 270, W, 270);
  potPath(x, 11); q = x.createLinearGradient(0, 0, W, 0); q.addColorStop(0, '#8C3F1E'); q.addColorStop(.2, '#E58A4C'); q.addColorStop(.32, '#FFB980'); q.addColorStop(.6, '#C9642F'); q.addColorStop(1, '#702C14'); x.fillStyle = q; x.fill(); x.strokeStyle = INK; x.lineWidth = 3; x.stroke(); potPath(x, 0); q = x.createLinearGradient(0, PT, 0, PB); q.addColorStop(0, '#2A1018'); q.addColorStop(1, '#4B1C1A'); x.fillStyle = q; x.fill(); x.lineWidth = 2; x.stroke();
}
function potPath(x, o) { x.beginPath(); x.moveTo(X0 - o, PT); x.lineTo(X0 - o, PB - COR); x.arc(X0 + COR, PB - COR, COR + o, Math.PI, Math.PI / 2, true); x.lineTo(X1 - COR, PB + o); x.arc(X1 - COR, PB - COR, COR + o, Math.PI / 2, 0, true); x.lineTo(X1 + o, PT); x.closePath(); }
function eye(x, y, r, look, happy) { if (happy) { g.strokeStyle = INK; g.lineWidth = 2.4; g.beginPath(); g.arc(x, y + r * .3, r * .7, Math.PI * 1.1, Math.PI * 1.9); g.stroke(); return; } g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.strokeStyle = INK; g.lineWidth = 1.7; g.stroke(); g.fillStyle = INK; g.beginPath(); g.arc(x - look * r * .35, y + r * .1, r * .52, 0, TAU); g.fill(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - look * r * .35 - r * .18, y - r * .12, r * .17, 0, TAU); g.fill(); }
function drawM(e) {
  const m = e.m, f = 1 - e.hp / e.max, G = gy() + e.zy, wk = e.mv && !e.full ? Math.sin(e.T * 17) : 0, fat = 1 + .42 * f, sq = 1 + e.sc * .13, hop = e.full ? Math.abs(Math.sin(e.full * 8)) * 16 * (e.full < 1 ? 1 : .4) : e.mv && !m.fly ? Math.abs(Math.sin(e.T * 9)) * 9 : 0; const w = m.w * fat * sq, h = m.h * (1 + .1 * f) / sq, y0 = G - hop - (m.fly ? m.h * .85 + Math.sin(e.T * 5) * 5 : 0), lean = e.bite ? -10 * Math.sin(e.bite / .3 * Math.PI) : 0;
  g.save(); if (e.full > 1) g.globalAlpha = 1 - (e.full - 1) * 2; g.fillStyle = 'rgba(0,0,0,.25)'; g.beginPath(); g.ellipse(e.x, G + 2, w * .46, 5, 0, 0, TAU); g.fill(); g.translate(e.x + lean, y0); g.rotate(wk * .045); g.strokeStyle = INK; g.lineWidth = 2.4;
  if (m.fly) { g.fillStyle = m.c2; for (const s of [-1, 1]) { g.save(); g.translate(s * w * .36, -h * .6); g.rotate(s * (-.5 + Math.sin(e.T * 22) * .5)); g.beginPath(); g.ellipse(s * 13, 0, 16, 8, 0, 0, TAU); g.fill(); g.stroke(); g.restore(); } } else { g.fillStyle = m.c2; for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * w * .24, -3 - Math.max(0, s * wk) * 5, w * .15, 6, 0, 0, TAU); g.fill(); g.stroke(); } }
  if (m.shell) { g.fillStyle = '#E8D3A8'; g.beginPath(); g.ellipse(w * .12, -h * .62, w * .52, h * .55, .1, 0, TAU); g.fill(); g.stroke(); g.lineWidth = 1.6; g.beginPath(); g.arc(w * .2, -h * .62, w * .27, 0, 5); g.stroke(); g.beginPath(); g.arc(w * .2, -h * .62, w * .13, 1, 6); g.stroke(); g.lineWidth = 2.4; }
  if (m.boss || e.k === 'obur') { g.fillStyle = '#FFF3DC'; for (const s of [-1, 1]) { g.beginPath(); g.moveTo(s * w * .2, -h * .92); g.quadraticCurveTo(s * w * .42, -h * 1.05, s * w * .36, -h * 1.22); g.quadraticCurveTo(s * w * .16, -h * 1.12, s * w * .08, -h * .95); g.fill(); g.stroke(); } } if (e.k === 'cimcime') { g.beginPath(); g.moveTo(0, -h); g.quadraticCurveTo(4, -h - 9, 9, -h - 11); g.stroke(); g.fillStyle = '#FFD84D'; g.beginPath(); g.arc(10, -h - 12, 3.6, 0, TAU); g.fill(); g.stroke(); }
  const q = g.createRadialGradient(-w * .15, -h * .7, 2, 0, -h * .45, w * .75); q.addColorStop(0, m.c); q.addColorStop(1, e.burn > 0 ? '#E8452E' : m.c2); g.fillStyle = q; g.beginPath(); g.moveTo(-w * .5, -h * .4); g.bezierCurveTo(-w * .5, -h * 1.12, w * .5, -h * 1.12, w * .5, -h * .4); g.bezierCurveTo(w * .5, h * .04, -w * .5, h * .04, -w * .5, -h * .4); g.fill(); g.stroke(); g.fillStyle = 'rgba(255,255,255,.3)'; g.beginPath(); g.ellipse(0, -h * .24, w * .3 * (1 + f * .2), h * .19, 0, 0, TAU); g.fill();
  const er = m.boss ? 10 : m.w * .125, hp = e.full > 0 || e.stun > 0; eye(-w * .22, -h * .66, er, 1, hp); eye(w * .08, -h * .66, er, 1, hp); if (m.boss && !hp) { g.lineWidth = 4; g.beginPath(); g.moveTo(-w * .36, -h * .84); g.lineTo(-w * .14, -h * .77); g.moveTo(w * .2, -h * .84); g.lineTo(0, -h * .77); g.stroke(); g.lineWidth = 2.4; }
  const mx = -w * .08, mo = e.full ? .5 : e.chew > 0 ? .35 + .65 * Math.abs(Math.sin(e.chew * 40)) : e.stun > 0 ? .3 : .55 + .2 * Math.sin(e.T * 4); g.fillStyle = '#5A1022'; g.beginPath(); if (e.full) g.arc(mx, -h * .47, w * .17, 0, Math.PI); else g.ellipse(mx, -h * .42, w * .19, h * .13 * mo + 1.5, 0, 0, TAU); g.fill(); g.stroke(); if (!e.full) { g.fillStyle = '#fff'; g.beginPath(); g.moveTo(mx - w * .11, -h * .42 - h * .1 * mo); g.lineTo(mx - w * .06, -h * .42); g.lineTo(mx - w * .01, -h * .42 - h * .125 * mo); g.fill(); } if (e.full || f > .5) { g.fillStyle = 'rgba(255,90,110,.45)'; for (const s of [-.36, .22]) { g.beginPath(); g.ellipse(w * s, -h * .52, w * .07, h * .045, 0, 0, TAU); g.fill(); } } g.restore();
  if (!e.full) { const bw = m.boss ? 96 : 42, by = y0 - h * (m.boss || e.k === 'obur' ? 1.26 : 1.12) - (e.k === 'cimcime' ? 12 : 4), bx = e.x - bw / 2; g.fillStyle = INK; g.beginPath(); g.roundRect(bx - 2, by - 2, bw + 4, 9, 4); g.fill(); g.fillStyle = '#7A4A4A'; g.fillRect(bx, by, bw, 5); g.fillStyle = f > .7 ? '#7CF08A' : '#FFC94D'; g.fillRect(bx, by, bw * f, 5); { const z = m.boss ? 1.15 : .92; g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 1.8; g.beginPath(); g.arc(e.x, by - 17 * z, 13.5 * z, 0, TAU); g.fill(); g.stroke(); put(e.fav, e.x, by - 17 * z, z * 9 / ING[e.fav].r); } }
}
function drawCook() {
  const G = gy(), th = cook, hx = 44, bob = Math.sin(time * 3) * 1.4; g.save(); g.strokeStyle = INK; g.lineWidth = 2.4; /* gövde */ g.fillStyle = '#fff'; g.beginPath(); g.roundRect(hx - 23, G - 50 + bob, 46, 54, 15); g.fill(); g.stroke(); g.fillStyle = '#E5484D'; g.beginPath(); g.roundRect(hx - 15, G - 50 + bob, 30, 9, 4); g.fill(); g.stroke(); /* baş */ g.fillStyle = '#F6C9A0'; g.beginPath(); g.arc(hx, G - 66 + bob, 20, 0, TAU); g.fill(); g.stroke(); eye(hx + 3, G - 70 + bob, 4, -1.2, run && run.st === 'clear'); eye(hx + 14, G - 70 + bob, 4, -1.2, run && run.st === 'clear'); g.fillStyle = '#4A2A1C'; g.beginPath(); g.moveTo(hx + 9, G - 62 + bob); g.quadraticCurveTo(hx + 20, G - 66 + bob, hx + 25, G - 57 + bob); g.quadraticCurveTo(hx + 15, G - 54 + bob, hx + 9, G - 58 + bob); g.quadraticCurveTo(hx + 2, G - 54 + bob, hx - 7, G - 57 + bob); g.quadraticCurveTo(hx - 2, G - 66 + bob, hx + 9, G - 62 + bob); g.fill(); /* şapka */ g.fillStyle = '#fff'; g.beginPath(); g.moveTo(hx - 17, G - 79 + bob); g.bezierCurveTo(hx - 34, G - 98 + bob, hx - 15, G - 112 + bob, hx - 5, G - 104 + bob); g.bezierCurveTo(hx + 2, G - 116 + bob, hx + 20, G - 110 + bob, hx + 17, G - 100 + bob); g.bezierCurveTo(hx + 30, G - 98 + bob, hx + 26, G - 84 + bob, hx + 17, G - 79 + bob); g.closePath(); g.fill(); g.stroke(); g.beginPath(); g.roundRect(hx - 18, G - 85 + bob, 36, 9, 3); g.fill(); g.stroke();
  /* tezgâh */ const hp = run ? run.hp / run.max : 1; g.fillStyle = '#A85B34'; g.beginPath(); g.roundRect(4, G - 26, wall - 14, 32, 5); g.fill(); g.stroke(); g.fillStyle = '#E3A066'; g.beginPath(); g.roundRect(0, G - 32, wall - 6, 10, 4); g.fill(); g.stroke(); g.strokeStyle = 'rgba(43,20,32,.35)'; g.lineWidth = 1.5; g.beginPath(); for (const a of [28, 52, 74]) { g.moveTo(a, G - 21); g.lineTo(a, G + 4); } g.stroke(); if (hp < .55) { g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(66, G - 32); g.lineTo(60, G - 20); g.lineTo(68, G - 12); g.lineTo(62, G + 2); g.stroke(); }
  /* tava kolu */ g.translate(hx + 18, G - 42 + bob); g.rotate(-.9 * th); g.strokeStyle = INK; g.lineWidth = 11; g.lineCap = 'round'; g.beginPath(); g.moveTo(-8, 4); g.lineTo(10, 0); g.stroke(); g.strokeStyle = '#fff'; g.lineWidth = 7; g.stroke(); g.fillStyle = '#4B4F5E'; g.strokeStyle = INK; g.lineWidth = 2.2; g.beginPath(); g.ellipse(27, -4, 15, 5.5, 0, 0, TAU); g.fill(); g.stroke(); for (let i = 0; i < Math.min(5, que.length); i++) put(que[i].t, 19 + i * 4, -8 - (i % 2) * 5, .62); g.restore();
  if (run) { g.fillStyle = INK; g.beginPath(); g.roundRect(5, G + 9, 90, 12, 6); g.fill(); g.fillStyle = hp > .5 ? '#7CF08A' : hp > .25 ? '#FFC94D' : '#FF5A4D'; g.beginPath(); g.roundRect(7, G + 11, Math.max(6, 86 * hp), 8, 4); g.fill(); g.font = '800 9px "Baloo 2",sans-serif'; g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(Math.ceil(run.hp) + '/' + run.max, 50, G + 15.8); }
}
const cup = (R, h) => { g.beginPath(); g.moveTo(-R, h); g.lineTo(-R, 0); g.arc(0, 0, R, Math.PI, 0); g.lineTo(R, h); };
function drawL(l, front) {
  const R = l.R + 2, h = l.h, a = l.main ? '#FFC56B' : '#8FE0D0'; g.save(); g.translate(l.x, l.y); g.lineCap = g.lineJoin = 'round';
  if (!front) { const top = SH + 12 - l.y; g.strokeStyle = INK; g.lineWidth = l.main ? 14 : 10; g.beginPath(); g.moveTo(0, -R); g.lineTo(0, top); g.stroke(); g.strokeStyle = '#D9A066'; g.lineWidth = l.main ? 8.5 : 5.5; g.stroke(); g.strokeStyle = 'rgba(255,240,200,.5)'; g.lineWidth = 1.8; g.beginPath(); g.moveTo(-2, -R); g.lineTo(-2, top); g.stroke(); cup(R, h); g.closePath(); g.fillStyle = 'rgba(30,8,14,.6)'; g.fill(); }
  else { cup(R, h); g.fillStyle = 'rgba(255,200,120,.16)'; g.fill(); g.strokeStyle = INK; g.lineWidth = 8.5; g.stroke(); g.strokeStyle = a; g.lineWidth = 4.6; g.stroke(); g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2; g.beginPath(); g.arc(0, 0, R, 3.5, 4.2); g.stroke();
    g.fillStyle = a; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.roundRect(-R * .3, -R - 7, R * .6, 10, 5); g.fill(); g.stroke();
    for (const s of [-1, 1]) { const t = (1 - l.k) * 1.9; g.save(); g.translate(s * R, h); g.rotate(-s * t); g.lineCap = 'round'; g.strokeStyle = INK; g.lineWidth = 8; g.beginPath(); g.moveTo(0, 0); g.lineTo(-s * (R - 1) * (l.k > .05 ? 1 : .34), 0); g.stroke(); g.strokeStyle = a; g.lineWidth = 4.2; g.stroke(); g.restore(); } }
  g.restore();
}
// ışık lekesi: bir kez çizilir, sonra resim olarak basılır (telefonda ucuz)
const LEKE = {}; function leke(c) { if (LEKE[c]) return LEKE[c]; const k = document.createElement('canvas'); k.width = k.height = 64; const x = k.getContext('2d'), q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, `rgba(${c},1)`); q.addColorStop(.4, `rgba(${c},.35)`); q.addColorStop(1, `rgba(${c},0)`); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return LEKE[c] = k; }
const par = (c, x, y, r, a, ry = r) => { g.globalAlpha = a; g.drawImage(leke(c), x - r, y - ry, r * 2, ry * 2); };
function atesIsik() { g.save(); g.globalCompositeOperation = 'lighter'; const n = 1 + .06 * Math.sin(time * 3.1) + .04 * Math.sin(time * 5.3); par('255,120,30', W / 2, H + 6, W * .62, .42 * n, 120); for (let i = 0; i < 16; i++) { const t = (time * (.16 + i % 5 * .025) + i * .381) % 1, x = 30 + (i * 97 % (W - 60)) + Math.sin(time * 1.3 + i * 2) * 14 * t; par('255,190,90', x, H - 8 - t * 210, 3.4 - t * 1.6, (1 - t) * .85); } g.restore(); }
function buhar(L) { g.save(); for (let i = 0; i < 7; i++) { const t = (time * .11 + i * .143) % 1; par('255,236,214', 70 + (i * 131 % (W - 140)) + Math.sin(time * .6 + i) * 16, L - t * 150, 26 + t * 44, Math.sin(t * Math.PI) * .13); } g.restore(); }
function draw() {
  if (!bgC) bg(); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(bgC, 0, 0); g.setTransform(SC, 0, 0, SC, 0, 0); g.lineJoin = 'round';
  /* ateş */ for (let i = 0; i < 9; i++) { const a = 60 + i * 38, h = 13 + 8 * Math.sin(time * 9 + i * 2.1); g.fillStyle = i % 2 ? '#FF8A2B' : '#FFC23D'; g.beginPath(); g.moveTo(a - 12, H + 2); g.quadraticCurveTo(a - 6, H - h, a, H - 6 - h); g.quadraticCurveTo(a + 7, H - h, a + 12, H + 2); g.fill(); }
  /* kazan içi */ const L = liq(); g.save(); potPath(g, 0); g.clip(); const q = g.createLinearGradient(0, L, 0, PB); q.addColorStop(0, 'rgba(255,150,50,.5)'); q.addColorStop(1, 'rgba(190,60,25,.6)'); g.fillStyle = q; g.beginPath(); g.moveTo(0, H); for (let a = 0; a <= W; a += 14) g.lineTo(a, L + Math.sin(a * .045 + time * 2) * 3 + Math.sin(a * .1 - time * 3) * 1.6); g.lineTo(W, H); g.fill(); g.restore();
  buhar(L); for (const l of ladles) drawL(l, 0); for (const p of balls) { const q = SPR[p.t]; if (p.t === 'nohut') g.drawImage(q.c, p.x - q.m, p.y - q.m, q.m * 2, q.m * 2); else put(p.t, p.x, p.y, 1, p.t === 'yogurt' ? 0 : p.a); } for (const l of ladles) drawL(l, 1); atesIsik();
  g.save(); potPath(g, 0); g.clip(); g.fillStyle = 'rgba(255,140,50,.13)'; g.fillRect(0, L, W, H); g.strokeStyle = 'rgba(255,225,160,.55)'; g.lineWidth = 2.4; g.beginPath(); for (let a = 0; a <= W; a += 14) g[a ? 'lineTo' : 'moveTo'](a, L + Math.sin(a * .045 + time * 2) * 3 + Math.sin(a * .1 - time * 3) * 1.6); g.stroke(); g.restore();
  /* kazan ağzı */ g.strokeStyle = INK; g.lineWidth = 2.6; g.fillStyle = '#F2A062'; for (const [a, w] of [[2, 26], [W - 28, 26]]) { g.beginPath(); g.roundRect(a, PT - 7, w, 14, 7); g.fill(); g.stroke(); }
  if (run && run.st === 'play' && run.ph === 'aim') { const l = ladles[0], b = l.y + l.h; let top = deep(l) + l.h; for (const p of balls) if (Math.abs(p.x - l.x) < l.R && p.y > b + 70 && p.y < top) top = p.y; const y1 = Math.max(b + 20, top - 8); g.fillStyle = 'rgba(255,240,200,.07)'; g.fillRect(l.x - l.R, b, l.R * 2, y1 - b); g.setLineDash([5, 8]); g.lineDashOffset = -time * 26; g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 2.4; g.beginPath(); for (const s of [-1, 1]) { g.moveTo(l.x + s * l.R, b + 6); g.lineTo(l.x + s * l.R, y1); } g.stroke(); g.setLineDash([]); const o = Math.sin(time * 6) * 4; g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 2.4; for (const s of [-1, 1]) { const q = l.x + s * (l.R + 22 + o); if (q < 12 || q > W - 12) continue; g.beginPath(); g.moveTo(q + s * 9, l.y); g.lineTo(q - s * 4, l.y - 10); g.lineTo(q - s * 4, l.y + 10); g.closePath(); g.stroke(); g.fill(); } }
  if (run) for (let i = 0; i < CX; i++) { g.fillStyle = i ? 'rgba(43,20,32,.2)' : 'rgba(200,30,40,.42)'; g.beginPath(); g.roundRect(118 + i * 54, SH - 25, 48, 13, 6); g.fill(); }
  drawCook(); [...mons].sort((a, b) => a.zy - b.zy).forEach(drawM);
  for (const p of proj) { if (p.T < 0) continue; const u = cl(p.T / p.D), x = lerp(p.x0, p.e.x - 4, u), y = lerp(p.y0, my(p.e) + p.e.m.h * .1, u) - Math.sin(u * Math.PI) * (p.hop ? 30 : 34); put(p.t, x, y, .95, p.T * 14); } for (const f of fly) put(f.t, f.x, f.y, 1, f.T * 5);
  for (const f of fx) { const a = 1 - f.T / f.L; g.globalAlpha = a; if (f.k === 'kalp') put('kalp', f.x, f.y, f.s); else { g.fillStyle = f.k === 'su' ? '#FFC06B' : f.k === 'alev' ? '#FF7A2B' : '#8FD8FF'; g.beginPath(); g.arc(f.x, f.y, f.k === 'su' ? f.s : f.k === 'alev' ? 7 * a : 3, 0, TAU); g.fill(); } g.globalAlpha = 1; }
  g.textAlign = 'center'; g.textBaseline = 'middle'; for (const t of txt) { const u = t.T / t.L; g.globalAlpha = u > .7 ? (1 - u) / .3 : 1; g.font = `800 ${t.z * (t.z > 24 ? bk(u * 5) : Math.min(1.15, .6 + u * 4))}px "Baloo 2",sans-serif`; g.lineWidth = t.z * .24; g.strokeStyle = INK; const hw = g.measureText(t.s).width / 2 + 6, x = cl(t.x, hw, W - hw), y = t.y - eo(u) * (t.z > 24 ? 8 : 24); g.strokeText(t.s, x, y); g.fillStyle = t.c; g.fillText(t.s, x, y); g.globalAlpha = 1; }
  if (run) { $('hGold').textContent = Math.round(run.gold); const n = CH[run.ch].n; $('hWave').textContent = n > 99 ? `${run.w}. öğün` : `${run.w}/${n}`; $('hBar').style.width = (100 * (run.st === 'play' ? 1 - (run.spawn.length + mons.filter(e => !e.full).length) / run.tot : 1)) + '%'; }
}

/* ---------- döngü + girdi ---------- */
// Fizik saniyede 60 adım; ekran 75/120/144 Hz ise iki adımın arası çizilir, yoksa her şey titreyerek ilerler
const HAR = () => [balls, ladles, mons, proj, fly]; function izle() { for (const l of HAR()) for (const o of l) { o._x = o.x; o._y = o.y; o._h = o.h; } }
function araCiz() { const k = Math.min(1, acc * 60), G = []; if (run && run.st !== 'pick') for (const l of HAR()) for (const o of l) { if (o._x === undefined) continue; const e = [o, o.x, o.y, o.h]; let q = 0; for (const [a, b] of [['x', '_x'], ['y', '_y'], ['h', '_h']]) if (typeof o[a] === 'number' && typeof o[b] === 'number' && Math.abs(o[a] - o[b]) < 60) { o[a] = o[b] + (o[a] - o[b]) * k; q = 1; } if (q) G.push(e); } draw(); for (const [o, x, y, h] of G) { if (x !== undefined) o.x = x; if (y !== undefined) o.y = y; if (h !== undefined) o.h = h; } }
let paused = false, last = 0, acc = 0; const speed = () => S.x2 ? 2 : 1;
function loop(t) { const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (!paused) { time += dt; if (run && run.st !== 'pick') { acc += dt * speed(); while (acc >= 1 / 60) { izle(); sim(1 / 60); acc -= 1 / 60; } } stepFx(dt); } if (!window.__noDraw) araCiz(); requestAnimationFrame(loop); }
const pos = e => { const b = cv.getBoundingClientRect(); return { x: (e.clientX - b.left) * W / b.width, y: (e.clientY - b.top) * W / b.width }; };
let held = false; const canAim = () => run && run.st === 'play' && !paused, steer = a => { aim = a; if (canAim() && run.ph !== 'dip') ladles[0].want = a.x; };
cv.addEventListener('pointerdown', e => { audio(); if (!canAim()) return; held = true; steer(pos(e)); try { cv.setPointerCapture(e.pointerId); } catch (_) {} });
cv.addEventListener('pointermove', e => { if (held || e.pointerType === 'mouse') steer(pos(e)); });
const go1 = x => { if (drop(x) && !S.seen2) { S.seen2 = 1; save(); hint(false); } };
cv.addEventListener('pointerup', e => { if (!held) return; held = false; const a = pos(e); if (a.y > SH - 40 && canAim()) go1(a.x); });
cv.addEventListener('pointercancel', () => held = false);
addEventListener('keydown', e => { if (!canAim() || run.ph !== 'aim') return; const l = ladles[0]; if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { l.want = cl(l.want + (e.key === 'ArrowLeft' ? -24 : 24), minX(l), maxX(l)); e.preventDefault(); } if ((e.key === ' ' || e.key === 'ArrowDown') && !e.repeat) { e.preventDefault(); audio(); go1(l.want); } });
function hint(on) { $('hint').hidden = !on; }
function show(id) { for (const k of ['home', 'pick', 'over', 'shop', 'pause', 'how']) $(k).hidden = k !== id; }
function modBas(m) { MD = m; start(m.ch ?? 3); popT(m.ad, W / 2, SH * .36, '#FFD84D', 30, 1.8); }
function home() { MD = null; run = null; mons = []; proj = []; fly = []; que = []; paused = false; $('hud').hidden = true; hint(false); bgC = null; ladles = [newL(1, W / 2)]; setR(); run = null; if (balls.length < 60) { balls.length = 0; const k = ['nohut', 'nohut', 'nohut', 'nohut', 'nohut', 'nohut', 'kofte', 'biber', 'limon', 'sogan', 'yogurt', 'altin']; for (let i = 0; i < NB_(); i++) balls.push(mk(pick(k), rnd(X0 + 30, X1 - 30), rnd(PT + 40, PB - 60))); for (let i = 0; i < 150; i++) phys(1 / 60); }
  $('places').innerHTML = CH.map((c, i) => { const o = i < S.open, b = S.best[i] || 0; return `<button class="place" data-ch="${i}" ${o ? '' : 'disabled'} style="--a:${c.sky[0]};--b:${c.sky[1]}"><b>${c.ad}</b><span>${o ? (b ? (i === 3 ? `Rekor: ${b}. öğün` : b >= 10 ? 'Tamamlandı ✓' : `En iyi: ${b}/10`) : c.alt) : '🔒 Öncekini bitir'}</span></button>`; }).join(''); gl(); show('home'); }
const gl = () => document.querySelectorAll('.gold').forEach(e => e.innerHTML = icon('altin') + S.gold);
function shop() { gl(); $('metas').innerHTML = Object.keys(META).map(k => { const l = ml(k), m = META[k], c = cost(l), mx = l >= MMAX; return `<div class="meta">${icon(m.ik)}<div><b>${m.ad}</b><span>${l ? m.d(l) : 'Henüz yok'}${mx ? '' : ` → ${m.d(l + 1)}`}</span></div><button data-m="${k}" ${mx || S.gold < c ? 'disabled' : ''}>${mx ? 'Tam' : icon('altin') + c}</button></div>`; }).join(''); show('shop'); }
let from = 'home';
document.addEventListener('click', e => { const b = e.target.closest('button,[data-a]'); if (!b) return; audio(); if (b.dataset.ch) { snd.tap(); return start(+b.dataset.ch); } if (b.dataset.k) return go(b.dataset.k); if (b.dataset.m) { const k = b.dataset.m, c = cost(ml(k)); if (S.gold >= c && ml(k) < MMAX) { S.gold -= c; S.meta[k] = ml(k) + 1; save(); snd.up(); shop(); } return; }
  const a = b.dataset.a; if (!a) return; snd.tap(); if (a === 'home') home(); if (a === 'shop') { from = $('over').hidden ? 'home' : 'over'; shop(); } if (a === 'back') { gl(); show(from); } if (a === 'again') start(run ? run.ch : 0); if (a === 'pause' && run && run.st !== 'pick' && run.st !== 'end') { paused = true; show('pause'); } if (a === 'resume') { paused = false; show(null); } if (a === 'quit') { paused = false; end(false); } if (a === 'how') show('how'); if (a === 'x2') { S.x2 = S.x2 ? 0 : 1; save(); ui(); } if (a === 'mute') { S.mute = S.mute ? 0 : 1; save(); ui(); audio(); } if (a === 'share') share(); });
function ui() { $('bx2').textContent = S.x2 ? '2×' : '1×'; $('bx2').classList.toggle('on', !!S.x2); document.querySelectorAll('[data-a=mute]').forEach(b => b.textContent = S.mute ? 'Ses kapalı' : 'Ses açık'); }
function share() { const u = location.origin + location.pathname, r = run && run.st === 'end' ? run : null; if (window.HG1X) HG1X.share({ heading: r ? 'Sonucunu paylaş' : 'Kazan Kepçe\'yi paylaş', title: 'Kazan Kepçe', text: r ? `Kazan Kepçe'de ${r.fed} aç canavar doyurdum, ${r.w}. öğüne kadar dayandım. Sen kaç öğün dayanırsın?` : 'Kepçeyi daldır, aç canavarları doyur! Ücretsiz, reklamsız:', url: u }); }
document.addEventListener('visibilitychange', () => { if (document.hidden && run && run.st === 'play' && !paused && !window.__noDraw) { paused = true; show('pause'); } });
addEventListener('resize', () => { layout(); }); layout(); if (document.fonts) document.fonts.load('800 20px "Baloo 2"').catch(() => {});
$('howL').innerHTML = [['nohut', 'Bol bol çıkar, az doyurur.'], ['kofte', 'Çok doyurur.'], ['biber', 'Ağzı yanar, 2 tur daha etki eder.'], ['limon', 'Yandaki canavarlara seker.'], ['sogan', 'Ağlatır, canavar o tur yürüyemez.'], ['yogurt', 'Tezgâhı onarır.'], ['altin', 'Mutfağını güçlendirmek için.']].map(([k, d]) => `<li>${icon(k)}<span><b>${ING[k].ad}</b> ${d}</span></li>`).join('');
$('hG').src = SPR.altin.c.toDataURL(); tanit(I, { S, kaydet: save, gir: modBas, dur: x => paused = !!x || !$('pause').hidden, ses: () => snd.tap(), evCiz: () => { gl(); if (!$('shop').hidden) shop(); } }); ui(); home(); requestAnimationFrame(loop);

/* test kancası: bot ile denge ölçümü */
window.__kk = window.G = { S, ready: true, mod: m => MD = m, get MD() { return MD; },  get run() { return run; }, balls, get mons() { return mons; }, get ladles() { return ladles; }, start, go, sim, drop, lv, BAL,
  bot(ch, meta, skill = 1, max = 900) { Object.assign(S, { meta: { ...meta }, mute: 1 }); start(ch); let t = 0, wait = 0; while (t < max && run && run.st !== 'end') { if (run.st === 'clear') { if (run.w >= CH[ch].n) { run.won = 1; break; } choose(); } if (run.st === 'pick') { const pr = ['boy', 'nohut', 'kofte', 'hiz', 'cirak', 'usta', 'favori', 'biber', 'limon', 'tezgah', 'sogan', 'yogurt', 'altin']; const c = run.choices.slice().sort((a, b) => pr.indexOf(a) - pr.indexOf(b)); go(skill > .5 ? c[0] : pick(c)); } sim(1 / 60); t += 1 / 60; if (run.ph === 'aim' && run.st === 'play') { wait += 1 / 60; if (wait > .7) { wait = 0; const l = ladles[0], e = target(), f = e && e.fav; let bx = W / 2, bs = -1; for (let i = 0; i < (skill > .5 ? 14 : 2); i++) { const x = rnd(minX(l), maxX(l)); let top = 1e9, s = 0; for (const q of balls) if (Math.abs(q.x - x) < l.R) top = Math.min(top, q.y); for (const q of balls) if (Math.abs(q.x - x) < l.R && q.y < top + l.R * 1.7) s += ING[q.t].d * (q.t === f ? 2 : 1); if (s > bs) { bs = s; bx = x; } } drop(bx); } } } return { w: run.w, hp: Math.round(run.hp), g: Math.round(run.gold), t: Math.round(t), dips: run.dips, tn: run.tn, fed: run.fed, food: Math.round(run.food), won: run.won || 0 }; } };
})();
