// A living favicon: a tiny canvas that follows the site's time of day and animates in the browser tab.
import '@fontsource/pacifico/latin-400.css';

const S = 64;
const FONT = '40px Pacifico, cursive';

function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function grad(c, stops, x0 = 0, y0 = 0, x1 = 0, y1 = S) { const g = c.createLinearGradient(x0, y0, x1, y1); stops.forEach(([o, col]) => g.addColorStop(o, col)); return g; }
function rays(c, x, y, r0, r1, n, rot, col, w) { c.save(); c.translate(x, y); c.rotate(rot); c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; for (let i = 0; i < n; i++) { c.rotate((Math.PI * 2) / n); c.beginPath(); c.moveTo(r0, 0); c.lineTo(r1, 0); c.stroke(); } c.restore(); }
function glow(c, x, y, r, col) { const g = c.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, S, S); }
function letter(c, t, fill, shadow, extra) {
  c.save(); c.translate(30, 46 + Math.sin(t * 1.6) * 1.2); c.rotate(-0.06 + Math.sin(t * 1.1) * 0.025);
  c.font = FONT; c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  if (extra) { c.shadowColor = extra; c.shadowBlur = 8; }
  c.fillStyle = shadow; c.fillText('A', 1.2, 2.2); c.shadowBlur = 0; c.fillStyle = fill; c.fillText('A', 0, 0); c.restore();
}
let moonBuf = null;
function moon(c, x, y, r, col) {
  if (!moonBuf) { moonBuf = document.createElement('canvas'); moonBuf.width = moonBuf.height = S; }
  const m = moonBuf.getContext('2d'); m.clearRect(0, 0, S, S);
  m.fillStyle = col; m.beginPath(); m.arc(x, y, r, 0, 7); m.fill();
  m.globalCompositeOperation = 'destination-out'; m.beginPath(); m.arc(x + r * 0.55, y - r * 0.3, r * 0.85, 0, 7); m.fill(); m.globalCompositeOperation = 'source-over';
  c.drawImage(moonBuf, 0, 0);
}
const STARS = [[10, 12, 0], [22, 7, 1.3], [54, 30, 2.1], [8, 40, 3.4], [47, 52, 4.2], [58, 8, 5.1], [16, 54, 0.7]];

export function drawFrame(c, phase, t) {
  c.clearRect(0, 0, S, S); c.save(); rr(c, 0, 0, S, S, 15); c.clip();
  if (phase === 'morning') {
    c.fillStyle = grad(c, [[0, '#ffe3b3'], [0.55, '#ffb787'], [1, '#ff8f6b']]); c.fillRect(0, 0, S, S);
    const sy = 52 - 9 * (0.5 + 0.5 * Math.sin(t * 0.9));
    glow(c, 32, sy, 34, 'rgba(255,240,170,.9)');
    rays(c, 32, sy, 13, 24, 12, t * 0.35, 'rgba(255,248,210,.75)', 2.4);
    c.fillStyle = '#ffd86b'; c.beginPath(); c.arc(32, sy, 11, 0, 7); c.fill();
    c.fillStyle = '#e9805b'; c.beginPath(); c.moveTo(-2, 64); c.lineTo(-2, 55); c.quadraticCurveTo(20, 47, 34, 55); c.quadraticCurveTo(50, 62, 66, 52); c.lineTo(66, 64); c.fill();
    letter(c, t, '#fffaf0', 'rgba(150,60,40,.45)');
  } else if (phase === 'afternoon') {
    c.fillStyle = grad(c, [[0, '#3d97ff'], [1, '#b8e3ff']]); c.fillRect(0, 0, S, S);
    glow(c, 50, 14, 30, 'rgba(255,255,255,.75)');
    rays(c, 50, 14, 8, 13, 10, t * 0.8, 'rgba(255,240,150,.95)', 2.2);
    c.fillStyle = '#ffe15a'; c.beginPath(); c.arc(50, 14, 6.4, 0, 7); c.fill();
    const cx = ((t * 7) % 96) - 22; c.fillStyle = 'rgba(255,255,255,.95)';
    [[0, 0, 9], [9, -3, 8], [17, 1, 7], [8, 3, 9]].forEach(([dx, dy, r]) => { c.beginPath(); c.arc(cx + dx, 53 + dy, r, 0, 7); c.fill(); });
    letter(c, t, '#ffffff', 'rgba(20,70,160,.55)');
  } else if (phase === 'evening') {
    c.fillStyle = grad(c, [[0, '#2d1f6b'], [0.45, '#b4467f'], [0.8, '#ff8a4c'], [1, '#ffc371']]); c.fillRect(0, 0, S, S);
    const sy = 49 + Math.sin(t * 0.8) * 2;
    glow(c, 46, sy, 30, 'rgba(255,170,90,.8)');
    c.fillStyle = '#ffd27a'; c.beginPath(); c.arc(46, sy, 8.5, 0, 7); c.fill();
    c.fillStyle = '#3a1f5c'; c.beginPath(); c.moveTo(-2, 64); c.lineTo(-2, 56); c.quadraticCurveTo(16, 52, 30, 57); c.quadraticCurveTo(48, 61, 66, 54); c.lineTo(66, 64); c.fill();
    const bx = ((t * 9) % 90) - 14; c.strokeStyle = 'rgba(40,20,70,.8)'; c.lineWidth = 1.6; c.lineCap = 'round';
    [[0, 0], [8, 4]].forEach(([dx, dy]) => { const f = Math.sin(t * 9 + dx) * 1.6; c.beginPath(); c.moveTo(bx + dx - 3, 14 + dy + f); c.quadraticCurveTo(bx + dx - 1.5, 11 + dy, bx + dx, 14 + dy); c.quadraticCurveTo(bx + dx + 1.5, 11 + dy, bx + dx + 3, 14 + dy + f); c.stroke(); });
    letter(c, t, '#fff1dc', 'rgba(70,20,70,.5)');
  } else {
    c.fillStyle = grad(c, [[0, '#080b2c'], [1, '#232a78']]); c.fillRect(0, 0, S, S);
    glow(c, 48, 15, 30, 'rgba(160,180,255,.35)');
    STARS.forEach(([x, y, p]) => { const a = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 2.2 + p)); c.fillStyle = `rgba(255,255,255,${a})`; const r = 1 + a * 0.9; c.fillRect(x - r / 2, y - r / 2, r, r); });
    moon(c, 50, 13, 7.5, '#f7ecc4');
    const k = (t % 7) / 1.1; if (k < 1) { const x = 14 + k * 34, y = 4 + k * 20; c.strokeStyle = `rgba(255,255,255,${1 - k})`; c.lineWidth = 1.5; c.beginPath(); c.moveTo(x, y); c.lineTo(x - 9, y - 5); c.stroke(); }
    letter(c, t, '#ffe9a6', 'rgba(5,8,40,.7)', 'rgba(255,215,120,.7)');
  }
  c.restore();
}

export function startLiveFavicon() {
  if (typeof document === 'undefined') return;
  const cv = document.createElement('canvas'); cv.width = cv.height = S; const c = cv.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let timer = 0, link = null, t0 = performance.now();
  const phase = () => document.documentElement.dataset.phase || 'afternoon';
  const paint = () => {
    drawFrame(c, phase(), (performance.now() - t0) / 1000);
    const l = document.createElement('link'); l.rel = 'icon'; l.type = 'image/png'; l.href = cv.toDataURL('image/png');
    document.querySelectorAll('link[rel~="icon"]').forEach((n) => n.remove()); document.head.appendChild(l); link = l;
  };
  const loop = () => { paint(); timer = setTimeout(loop, document.hidden ? 1000 : 110); };
  const start = () => { clearTimeout(timer); if (still) paint(); else loop(); };
  (document.fonts ? document.fonts.load(FONT).catch(() => {}) : Promise.resolve()).then(start);
  new MutationObserver(() => { if (still) paint(); }).observe(document.documentElement, { attributes: true, attributeFilter: ['data-phase'] });
  return () => { clearTimeout(timer); if (link) link.remove(); };
}
