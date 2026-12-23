/*
 * The glass on the Savour & Sip pages. pour(name) empties it, then fills it with
 * that drink. The animation stops by itself once the drink has settled.
 */
const INK = '#2b1218';
const TAU = Math.PI * 2;
const RECIPES = {
  sorrel: { top: '#d42a47', deep: '#8f0d27', fizz: 0 },
  smash: { top: '#a33a72', deep: '#571539', fizz: 0 },
  mojito: { top: '#ff8d8a', deep: '#e5475a', fizz: 0.6 },
  spritz: { top: '#9297ea', deep: '#4b50b4', fizz: 1 },
  sparkler: { top: '#d5ecbd', deep: '#9cc97d', fizz: 1 },
  punch: { top: '#ffb347', deep: '#ea5a1f', fizz: 0 },
};

export function createGlass(canvas) {
  const g = canvas.getContext('2d');
  let W = 0, H = 0, name = 'sorrel', next = null, level = 0, wave = 0, time = 0, still = 0, bubbles = [], garnish = 0;
  const FULL = 0.8;

  const resize = () => {
    const b = canvas.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    W = b.width; H = b.height; canvas.width = Math.round(W * d); canvas.height = Math.round(H * d); g.setTransform(d, 0, 0, d, 0, 0);
  };
  const shape = () => {
    const h = Math.min(H * 0.6, W * 0.92), tw = h * 0.4, bw = h * 0.33, cx = W / 2, bot = H * 0.95, top = bot - h;
    return { h, cx, bot, top, half: (y) => bw + (tw - bw) * ((bot - y) / h), base: h * 0.07, wall: h * 0.022 };
  };

  function wheel(x, y, r, rind, flesh, turn = 0) {
    g.save(); g.translate(x, y); g.rotate(turn); g.lineWidth = 2; g.strokeStyle = INK;
    g.fillStyle = rind; g.beginPath(); g.arc(0, 0, r, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = '#fff4dc'; g.beginPath(); g.arc(0, 0, r * 0.86, 0, TAU); g.fill();
    g.fillStyle = flesh;
    for (let i = 0; i < 8; i++) { const a = (i / 8) * TAU; g.beginPath(); g.moveTo(Math.cos(a + TAU / 16) * r * 0.1, Math.sin(a + TAU / 16) * r * 0.1); g.arc(0, 0, r * 0.76, a + 0.07, a + TAU / 8 - 0.07); g.closePath(); g.fill(); }
    g.restore();
  }
  function leaf(x, y, l, a, col = '#3f8f4d') {
    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 1.8;
    g.beginPath(); g.moveTo(0, 0); g.bezierCurveTo(l * 0.25, -l * 0.42, l * 0.8, -l * 0.34, l, 0); g.bezierCurveTo(l * 0.8, l * 0.34, l * 0.25, l * 0.42, 0, 0); g.fill(); g.stroke();
    g.beginPath(); g.moveTo(l * 0.1, 0); g.lineTo(l * 0.8, 0); g.lineWidth = 1.2; g.stroke(); g.restore();
  }
  function ball(x, y, r, col) {
    g.fillStyle = col; g.strokeStyle = INK; g.lineWidth = 1.8; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke();
    g.fillStyle = 'rgba(255,255,255,.65)'; g.beginPath(); g.arc(x - r * 0.35, y - r * 0.38, r * 0.2, 0, TAU); g.fill();
  }
  function blackberry(x, y, r) { [[-0.5, -0.35], [0.5, -0.35], [0, -0.6], [-0.62, 0.2], [0.62, 0.2], [0, 0.1], [-0.3, 0.65], [0.35, 0.65]].forEach(([a, b]) => ball(x + a * r, y + b * r, r * 0.46, '#40204f')); }
  function stick(x, y, l, w, a) {
    g.save(); g.translate(x, y); g.rotate(a); g.fillStyle = '#a4562a'; g.strokeStyle = INK; g.lineWidth = 2;
    [-w, 0].forEach((o) => { g.beginPath(); g.roundRect(o, -l, w, l, w * 0.4); g.fill(); g.stroke(); }); g.restore();
  }

  // Behind the glass wall, standing in the drink
  function inside(s) {
    const r = s.h * 0.1;
    if (name === 'sorrel') stick(s.cx + s.h * 0.1, s.bot - s.h * 0.28, s.h * 0.98, s.h * 0.045, 0.3);
    if (name === 'mojito') { leaf(s.cx + r * 0.6, s.top + r * 0.9, r * 2.3, -1.1); leaf(s.cx + r * 0.3, s.top + r, r * 2.1, -1.95); leaf(s.cx + r * 1.2, s.top + r, r * 1.9, -0.5); }
    if (name === 'smash') { leaf(s.cx - r * 1.1, s.top + r, r * 2.1, -1.9); leaf(s.cx - r * 0.9, s.top + r, r * 2.2, -1.15); }
    if (name === 'spritz') { leaf(s.cx + r, s.top + r, r * 2.5, -1.25, '#4d9a3f'); leaf(s.cx + r * 0.9, s.top + r, r * 2, -2, '#4d9a3f'); }
    if (name === 'sparkler') {
      g.strokeStyle = INK; [[-1.5, '#5f9a48'], [-0.3, '#d9eec4'], [0.9, '#5f9a48']].forEach(([o, c], i) => { g.save(); g.translate(s.cx + o * r, s.top + r); g.rotate(-0.12 + i * 0.14); g.fillStyle = c; g.lineWidth = 1.8; g.beginPath(); g.roundRect(0, -r * 2.4 - i * 6, r * 0.85, r * 5.6, r * 0.42); g.fill(); g.stroke(); g.restore(); });
    }
    if (name === 'punch') { g.save(); g.translate(s.cx + r * 1.4, s.top + r * 4); g.rotate(0.24); g.fillStyle = '#d3203a'; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.roundRect(0, -s.h * 0.72, r * 0.42, s.h * 0.8, 4); g.fill(); g.stroke(); g.restore(); }
  }
  // Over the rim
  function rim(s) {
    const r = s.h * 0.1, l = s.cx - s.half(s.top);
    if (name === 'sorrel') wheel(l + r * 0.5, s.top + r * 0.1, r * 1.55, '#ef8a1f', '#f9a83c', 0.2);
    if (name === 'smash') { blackberry(s.cx + r * 1.5, s.top - r * 0.75, r * 0.78); blackberry(s.cx + r * 2.9, s.top - r * 0.55, r * 0.7); g.strokeStyle = INK; g.lineWidth = 3; g.beginPath(); g.moveTo(s.cx + r * 0.1, s.top - r * 0.85); g.lineTo(s.cx + r * 4.7, s.top - r * 0.4); g.stroke(); }
    if (name === 'mojito') { g.save(); g.translate(l + r * 0.4, s.top + r * 0.5); g.rotate(-0.5); [[2.3, '#3f8f4d'], [2.02, '#f3f7d8'], [1.8, '#f2485b']].forEach(([k, c], i) => { g.fillStyle = c; g.beginPath(); g.moveTo(-r * k, 0); g.arc(0, 0, r * k, Math.PI, 0, true); g.closePath(); g.rotate(0); g.fill(); if (!i) { g.strokeStyle = INK; g.lineWidth = 2; g.stroke(); } }); g.fillStyle = INK; [[-0.9, 0.5], [0, 0.95], [0.9, 0.5], [-0.35, 0.35], [0.4, 0.3]].forEach(([a, b]) => { g.beginPath(); g.ellipse(a * r, b * r, r * 0.09, r * 0.15, 0, 0, TAU); g.fill(); }); g.restore(); }
    if (name === 'spritz') { [[-2.6, 0], [-1.55, -0.12], [-0.5, -0.24]].forEach(([a, b]) => ball(s.cx + a * r, s.top - r * 0.6 + b * r, r * 0.52, '#3e4695')); g.strokeStyle = INK; g.lineWidth = 2.5; g.beginPath(); g.moveTo(s.cx - r * 4.6, s.top - r * 0.38); g.lineTo(s.cx + r * 0.7, s.top - r * 0.98); g.stroke(); }
    if (name === 'sparkler') { const x = s.cx + s.half(s.top) - r * 0.3, y = s.top; for (let i = 0; i < 5; i++) { const a = (i / 5) * TAU - 1.57; g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 1.8; g.beginPath(); g.ellipse(x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.42, a, 0, TAU); g.fill(); g.stroke(); } ball(x, y, r * 0.36, '#f3c544'); }
    if (name === 'punch') { wheel(l + r * 0.5, s.top + r * 0.1, r * 1.5, '#e8641b', '#ff9a3d', 0.4); const x = s.cx + r * 0.2, y = s.top - r * 0.3; g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + r * 0.2, y - r * 1.4, x + r * 1.1, y - r * 1.9); g.stroke(); ball(x, y, r * 0.62, '#d3203a'); }
  }

  function draw() {
    if (!W) return;
    const s = shape(), c = RECIPES[name], inner = (y) => s.half(y) - s.wall, floor = s.bot - s.base, span = floor - s.top;
    const sy = floor - span * level, ripple = (x) => Math.sin(x * 0.05 + time * 9) * wave * 7 + Math.sin(x * 0.11 - time * 13) * wave * 3;
    g.clearRect(0, 0, W, H);
    g.fillStyle = 'rgba(43,18,24,.1)'; g.beginPath(); g.ellipse(s.cx + s.h * 0.05, s.bot + 2, s.h * 0.44, s.h * 0.035, 0, 0, TAU); g.fill();

    // Inside of the glass
    const body = (top, half, bottom) => { g.beginPath(); g.moveTo(s.cx - half(top), top); g.lineTo(s.cx - half(bottom), bottom - 10); g.quadraticCurveTo(s.cx - half(bottom), bottom, s.cx - half(bottom) + 12, bottom); g.lineTo(s.cx + half(bottom) - 12, bottom); g.quadraticCurveTo(s.cx + half(bottom), bottom, s.cx + half(bottom), bottom - 10); g.lineTo(s.cx + half(top), top); };
    body(s.top, s.half, s.bot); g.closePath(); g.fillStyle = 'rgba(255,255,255,.72)'; g.fill();
    g.save(); g.globalAlpha = garnish; g.translate(0, (1 - garnish) * -26); inside(s); g.restore();

    // The drink
    if (level > 0.004) {
      g.save(); body(s.top, inner, floor); g.closePath(); g.clip();
      const l = s.cx - inner(s.top) - 4, r = s.cx + inner(s.top) + 4, f = g.createLinearGradient(0, sy, 0, floor);
      f.addColorStop(0, c.top); f.addColorStop(1, c.deep);
      g.globalAlpha = 0.9; g.fillStyle = f; g.beginPath(); g.moveTo(l, floor + 4); for (let x = l; x <= r; x += 6) g.lineTo(x, sy + ripple(x)); g.lineTo(r, floor + 4); g.fill(); g.globalAlpha = 1;
      g.strokeStyle = 'rgba(255,255,255,.75)'; g.lineWidth = 3; g.beginPath(); for (let x = l; x <= r; x += 6) g[x === l ? 'moveTo' : 'lineTo'](x, sy + ripple(x) + 2); g.stroke();
      // Ice floats with the level
      const k = s.h * 0.17;
      [[-0.44, 0.34, -0.25], [0.34, 0.2, 0.32], [-0.02, 1.02, 0.12]].forEach(([ox, oy, a], i) => {
        const y = Math.min(sy + oy * k + Math.sin(time * 5 + i * 2) * wave * 9, floor - k * 0.62);
        g.save(); g.translate(s.cx + ox * s.half(y) * 1.1, y); g.rotate(a + Math.sin(time * 4 + i) * wave * 0.25);
        g.fillStyle = 'rgba(255,255,255,.34)'; g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; g.beginPath(); g.roundRect(-k / 2, -k / 2, k, k, k * 0.2); g.fill(); g.stroke();
        g.strokeStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.moveTo(-k * 0.27, k * 0.05); g.lineTo(-k * 0.27, -k * 0.27); g.lineTo(k * 0.02, -k * 0.27); g.stroke(); g.restore();
      });
      g.fillStyle = 'rgba(255,255,255,.8)'; bubbles.forEach((b) => { g.beginPath(); g.arc(s.cx + b.x * inner(b.y), b.y, b.r, 0, TAU); g.fill(); });
      g.restore();
    }
    // The pour
    if (next === null && level < FULL - 0.004) {
      const x = s.cx - s.h * 0.02, w = s.h * 0.05, f = g.createLinearGradient(0, 0, 0, s.top); f.addColorStop(0, 'rgba(255,255,255,0)'); f.addColorStop(0.25, c.top); f.addColorStop(1, c.top);
      g.fillStyle = f; g.beginPath(); g.moveTo(x - w * 0.62, 0); g.quadraticCurveTo(x - w * 0.35, sy * 0.5, x - w * 0.4 + Math.sin(time * 14) * 1.5, sy + 8); g.lineTo(x + w * 0.4 + Math.sin(time * 14) * 1.5, sy + 8); g.quadraticCurveTo(x + w * 0.35, sy * 0.5, x + w * 0.62, 0); g.fill();
    }
    // The glass itself
    g.strokeStyle = INK; g.lineWidth = 2.6; g.lineJoin = 'round'; g.lineCap = 'round'; body(s.top, s.half, s.bot); g.stroke();
    g.lineWidth = 1.6; g.beginPath(); g.moveTo(s.cx - inner(floor) + 6, floor); g.lineTo(s.cx + inner(floor) - 6, floor); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.6)'; g.lineWidth = s.h * 0.022; g.beginPath(); g.moveTo(s.cx - inner(s.top + s.h * 0.14) + s.h * 0.055, s.top + s.h * 0.16); g.lineTo(s.cx - inner(s.top + s.h * 0.62) + s.h * 0.055, s.top + s.h * 0.62); g.stroke();
    g.save(); g.globalAlpha = garnish; g.translate(0, (1 - garnish) * -26); rim(s); g.restore();
  }

  // Returns false once nothing is moving.
  function advance(dt) {
    time += dt;
    const s = shape(), fizz = RECIPES[name].fizz;
    if (next !== null) {
      level -= dt * 2.1; garnish = Math.max(0, garnish - dt * 5); wave = Math.min(1, wave + dt * 3);
      if (level <= 0) { level = 0; name = next; next = null; bubbles = []; }
    } else if (level < FULL) { level = Math.min(FULL, level + dt * 0.62); wave = Math.min(1, wave + dt * 4); still = 0; }
    else { wave *= Math.exp(-dt * 1.5); garnish = Math.min(1, garnish + dt * 3); still += dt; }
    const top = s.bot - s.base - (s.bot - s.base - s.top) * level;
    if (fizz && next === null && level > 0.15 && still < 5 && Math.random() < fizz * dt * 26) bubbles.push({ x: (Math.random() - 0.5) * 1.7, y: s.bot - s.base - 4, r: 1.3 + Math.random() * 2.2 });
    bubbles.forEach((b) => { b.y -= (70 + b.r * 26) * dt; }); bubbles = bubbles.filter((b) => b.y > top + 5);
    return next !== null || level < FULL || wave > 0.015 || garnish < 1 || bubbles.length > 0;
  }

  resize();
  return {
    resize, draw, advance,
    pour(n) { if (n !== name || next !== null) next = n; },
    set(n) { name = n; next = null; level = FULL; garnish = 1; wave = 0; still = 9; bubbles = []; },
  };
}
