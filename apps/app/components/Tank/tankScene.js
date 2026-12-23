/*
 * A sequencing batch reactor in cross-section, drawn on a canvas. One tank runs
 * through five steps: fill, react, settle, decant, idle. Lengths are fractions
 * of the tank, so the same drawing works at any size.
 */
export const STEPS = [['Fill', 6], ['React', 7], ['Settle', 6], ['Decant', 6], ['Idle', 2.5]];
const LOW = 0.44, HIGH = 0.86, BED = 0.17;
const INK = '#17343a', FLOC = ['#cfa65c', '#b5843f', '#8f6229'];
const lerp = (a, b, t) => a + (b - a) * t;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (t) => t * t * (3 - 2 * t);
const mix = (a, b, t) => a.map((v, i) => lerp(v, b[i], t));

function dot(size, paint) {
  const c = document.createElement('canvas');
  c.width = c.height = size;
  paint(c.getContext('2d'), size / 2);
  return c;
}

export function createTank(canvas) {
  const g = canvas.getContext('2d');
  let W = 0, H = 0, T = null, flocs = [], bubbles = [], time = 0, step = 0, at = 0, air = 0, front = 0, level = LOW, flow = 0, due = 0;

  const flocSprites = FLOC.map((col) => dot(24, (c, r) => {
    c.fillStyle = col;
    [[0, 0, 0.5], [-0.35, 0.2, 0.36], [0.34, 0.16, 0.38], [0.05, -0.36, 0.34]].forEach(([x, y, s]) => { c.beginPath(); c.arc(r + x * r, r + y * r, s * r, 0, 7); c.fill(); });
  }));
  const bubbleSprite = dot(32, (c, r) => {
    const f = c.createRadialGradient(r * 0.7, r * 0.65, 1, r, r, r);
    f.addColorStop(0, 'rgba(255,255,255,.95)'); f.addColorStop(0.45, 'rgba(235,250,250,.35)'); f.addColorStop(0.85, 'rgba(235,250,250,.55)'); f.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = f; c.beginPath(); c.arc(r, r, r, 0, 7); c.fill();
  });

  function resize() {
    const box = canvas.getBoundingClientRect(), d = Math.min(2, window.devicePixelRatio || 1);
    W = box.width; H = box.height;
    if (!W || !H) return;
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
    g.setTransform(d, 0, 0, d, 0, 0);
    const w = Math.min(W * (W < 735 ? 0.8 : 0.76), 1240), wall = clamp(w * 0.022, 9, 26);
    T = { x: (W - w) / 2, w, top: H * 0.13, wall, h: H * 0.87 - wall * 1.5 - H * 0.06 };
    T.floor = T.top + T.h;
    T.grade = T.top + T.h * 0.2;
    const n = Math.round(clamp((w * T.h) / 420, 380, 1300));
    while (flocs.length < n) {
      const bed = Math.pow(Math.random(), 1.25) * BED;
      flocs.push({ x: Math.random(), y: bed, bed, r: 1.5 + Math.random() * 2.6, s: 0.6 + Math.random() * 0.8, k: Math.floor(Math.random() * 3), a: Math.random() * 7 });
    }
    flocs.length = n;
  }
  const X = (x) => T.x + x * T.w, Y = (y) => T.floor - y * T.h;
  const surface = (x) => Math.sin(x * 21 + time * 2.1) * (0.0016 + air * 0.005) + Math.sin(x * 47 - time * 3.3) * (0.0008 + air * 0.0035);

  function advance(dt) {
    time += dt; at += dt;
    if (at >= STEPS[step][1]) { at = 0; step = (step + 1) % STEPS.length; }
    const p = at / STEPS[step][1];
    const want = [lerp(LOW, HIGH, smooth(p)), HIGH, HIGH, lerp(HIGH, LOW, smooth(p)), LOW][step];
    level += clamp(want - level, -dt * 0.35, dt * 0.35);
    const ease = 1 - Math.exp(-dt * 1.8);
    air += ((step === 1 && p < 0.93 ? 1 : step === 0 ? 0.3 : 0) - air) * ease;
    flow += ((step === 0 || step === 3 ? (p > 0.94 ? 0 : 1) : 0) - flow) * (1 - Math.exp(-dt * 5));
    // The line between clear water and cloudy: air drives it up, settling lets it down.
    const cloud = step === 1 && p < 0.95 ? 1 : step === 0 ? 0.16 : 0;
    front += clamp(cloud - front, -dt * 0.21, dt * (0.2 + air * 0.4));

    for (const f of flocs) {
      // Air lifts the solids in rolling cells; without it they sink to the bed.
      const cells = Math.PI * 6, a = f.x * cells, b = (f.y / level) * Math.PI;
      const vx = Math.sin(a) * Math.cos(b) * 0.09 + Math.sin(f.a * 3 + time * 1.7) * 0.05 + (Math.random() - 0.5) * 0.5;
      const vy = -Math.cos(a) * Math.sin(b) * 0.42 + Math.cos(f.a * 2 + time * 1.3) * 0.08 + (Math.random() - 0.5) * 0.6 + (f.y < 0.12 ? 0.22 : f.y > level - 0.1 ? -0.16 : 0);
      const sink = f.y > f.bed ? -Math.min(0.17 * f.s, (f.y - f.bed) * 2.2) : (f.bed - f.y) * 1.5;
      f.x += (vx * air + (0.5 - Math.random()) * 0.02 * (1 - air) * (f.y > f.bed + 0.02 ? 1 : 0)) * dt; f.y += (vy * air + sink * (1 - air)) * dt;
      if (f.x < 0.006) f.x = 0.006; else if (f.x > 0.994) f.x = 0.994;
      f.y = clamp(f.y, 0.006, level - 0.012);
    }
    if (air > 0.35 && step === 1) {
      due += (T.w / 1000) * 190 * dt;
      for (; due >= 1; due--) {
        const k = Math.floor(Math.random() * 12);
        bubbles.push({ x: 0.06 + (k * 0.88) / 11 + (Math.random() - 0.5) * 0.06, y: 0.055, r: 1.4 + Math.random() * 3, a: Math.random() * 7 });
      }
    }
    for (const q of bubbles) { q.y += (0.3 + q.r * 0.035) * dt; q.x += (Math.sin(q.a + time * 5) * 0.03 + Math.sin(q.a * 2) * 0.03) * dt; q.r += dt * 0.7; }
    bubbles = bubbles.filter((q) => q.y < level);
  }

  function pipe(points, w) {
    g.lineJoin = 'round'; g.lineCap = 'butt';
    [[INK, w + 2.5], ['#e9eef0', w]].forEach(([c, lw]) => { g.strokeStyle = c; g.lineWidth = lw; g.beginPath(); points.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke(); });
  }
  function stream(points, w) {
    if (flow < 0.03) return;
    g.save(); g.globalAlpha = flow; g.strokeStyle = step === 0 ? '#a99261' : '#2f939b'; g.lineWidth = w; g.lineJoin = 'round';
    g.beginPath(); points.forEach((p, i) => (i ? g.lineTo(...p) : g.moveTo(...p))); g.stroke();
    g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = Math.max(1.2, w * 0.22); g.setLineDash([w * 1.6, w * 2.2]); g.lineDashOffset = -time * 90; g.stroke(); g.restore();
  }

  function draw() {
    if (!T) return;
    g.clearRect(0, 0, W, H);
    const { x, w, top, wall, h, floor, grade } = T, pw = clamp(w * 0.02, 9, 22), sy = Y(level);

    // Ground, fading into the page underneath
    const earth = g.createLinearGradient(0, grade, 0, H);
    earth.addColorStop(0, '#dfe5e7'); earth.addColorStop(0.62, '#e6ebec'); earth.addColorStop(1, 'rgba(244,245,247,0)');
    g.fillStyle = earth; g.fillRect(0, grade, W, H - grade);
    g.strokeStyle = 'rgba(23,52,58,.5)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(0, grade); g.lineTo(x, grade); g.moveTo(x + w, grade); g.lineTo(W, grade); g.stroke();

    // Inside of the tank, then the water
    g.fillStyle = '#eef1f2'; g.fillRect(x, top, w, h);
    const line = () => { g.beginPath(); g.moveTo(x, floor); for (let i = 0; i <= 90; i++) g.lineTo(x + (w * i) / 90, Y(level + surface(i / 90))); g.lineTo(x + w, floor); g.closePath(); };
    const water = g.createLinearGradient(0, sy, 0, floor);
    water.addColorStop(0, '#46aab1'); water.addColorStop(0.55, '#19717b'); water.addColorStop(1, '#0d4550');
    g.save(); line(); g.fillStyle = water; g.fill(); g.clip();
    // Light through clear water
    g.globalCompositeOperation = 'screen';
    for (let i = 0; i < 7; i++) {
      const cx = x + w * (0.04 + i * 0.155 + Math.sin(time * 0.25 + i * 2) * 0.02), bw = w * (0.03 + (i % 3) * 0.014);
      const ray = g.createLinearGradient(0, sy, 0, floor);
      ray.addColorStop(0, 'rgba(150,225,225,0.2)'); ray.addColorStop(0.8, 'rgba(150,225,225,0)');
      g.fillStyle = ray; g.beginPath(); g.moveTo(cx, sy - 8); g.lineTo(cx + bw, sy - 8); g.lineTo(cx + bw * 2.1 - h * 0.22, floor); g.lineTo(cx - h * 0.3, floor); g.fill();
    }
    g.globalCompositeOperation = 'source-over';
    // Cloudy water below the front, thickening into the settled bed
    const cy = Y(BED * 0.9 + front * (level + 0.12 - BED * 0.9)), soft = h * (0.05 + front * 0.05);
    const thick = g.createLinearGradient(0, cy - soft, 0, floor), full = clamp((2 * soft) / (floor - cy + soft), 0.05, 0.9);
    thick.addColorStop(0, 'rgba(196,158,98,0)'); thick.addColorStop(full, `rgba(${mix([140, 98, 48], [188, 150, 92], front).map(Math.round).join()},.95)`);
    thick.addColorStop(1, `rgb(${mix([88, 58, 28], [134, 98, 52], front).map(Math.round).join()})`);
    g.fillStyle = thick; g.fillRect(x, Math.max(cy - soft, sy - 20), w, floor);
    const scale = clamp(w / 1000, 0.7, 1.15);
    for (const f of flocs) { const r = f.r * scale * 1.5; g.globalAlpha = 0.55 + f.s * 0.25; g.drawImage(flocSprites[f.k], X(f.x) - r, Y(f.y) - r, r * 2, r * 2); }
    g.globalAlpha = 0.85;
    for (const q of bubbles) { const r = q.r * scale; g.drawImage(bubbleSprite, X(q.x) - r, Y(q.y) - r, r * 2, r * 2); }
    g.globalAlpha = 1; g.restore();
    g.strokeStyle = 'rgba(255,255,255,.85)'; g.lineWidth = 2; g.beginPath();
    for (let i = 0; i <= 90; i++) g[i ? 'lineTo' : 'moveTo'](x + (w * i) / 90, Y(level + surface(i / 90)) + 1); g.stroke();

    // Air grid on the floor
    const ay = Y(0.035);
    g.fillStyle = '#e9eef0'; g.strokeStyle = INK; g.lineWidth = 1.2;
    g.fillRect(X(0.03), ay, w * 0.94, Math.max(3, pw * 0.3));
    for (let k = 0; k < 12; k++) { const cx = X(0.06 + (k * 0.88) / 11), dw = w * 0.034; g.beginPath(); g.roundRect(cx - dw / 2, ay - pw * 0.36, dw, pw * 0.36, 3); g.fill(); g.stroke(); }
    const dx = X(0.03);
    pipe([[dx, ay], [dx, top - h * 0.09], [x - wall - w * 0.03, top - h * 0.09], [x - wall - w * 0.03, grade]], pw * 0.46);

    // Inlet, from the left edge of the screen
    const iy = top + h * 0.085, end = X(0.085);
    if (flow > 0.03 && step === 0) stream([[end + pw * 0.1, iy + pw * 0.4], [end + pw * 0.1, sy + 6]], pw * 0.72);

    // Floating decanter: its pipe swings down with the water to a fixed outlet
    const px = X(0.985), py = Y(0.36), fx = X(0.76), fy = Y(level) + 2, out = [[fx, fy + pw * 1.1], [px, py], [W + 20, py]];
    pipe(out, pw * 0.8); if (step === 3) stream(out, pw * 0.5);
    g.fillStyle = '#fff'; g.strokeStyle = INK; g.lineWidth = 1.5;
    [-1, 1].forEach((s) => { g.beginPath(); g.roundRect(fx + s * pw * 1.7 - pw * 1.05, fy - pw * 0.62, pw * 2.1, pw * 1.15, pw * 0.57); g.fill(); g.stroke(); });
    g.fillStyle = '#c4173f'; g.beginPath(); g.roundRect(fx - pw * 0.85, fy - pw * 0.25, pw * 1.7, pw * 1.35, 3); g.fill();

    // Concrete, cut through
    g.fillStyle = '#b4bfc2'; g.strokeStyle = INK; g.lineWidth = 1.5;
    g.beginPath(); g.moveTo(x - wall, top); g.lineTo(x, top); g.lineTo(x, floor); g.lineTo(x + w, floor); g.lineTo(x + w, top); g.lineTo(x + w + wall, top);
    g.lineTo(x + w + wall, floor + wall * 1.5); g.lineTo(x - wall, floor + wall * 1.5); g.closePath(); g.fill(); g.stroke();
    pipe([[-20, iy], [end, iy], [end, iy + pw * 0.9]], pw); if (step === 0) stream([[-20, iy], [end, iy], [end, iy + pw * 0.9]], pw * 0.6);
    pipe([[x + w - 2, py], [W + 20, py]], pw * 0.8); if (step === 3) stream([[x + w - 2, py], [W + 20, py]], pw * 0.5);

    // Handrail
    g.strokeStyle = INK; g.lineWidth = 1.4; const rh = h * 0.085, rw = w * 0.17, rx = x + w + wall - rw;
    g.fillStyle = '#b4bfc2'; g.fillRect(rx, top - 4, rw, 5); g.strokeRect(rx, top - 4, rw, 5);
    g.beginPath(); for (let i = 0; i <= 4; i++) { const q = rx + 2 + ((rw - 4) * i) / 4; g.moveTo(q, top - 4); g.lineTo(q, top - 4 - rh); }
    g.moveTo(rx + 2, top - 4 - rh); g.lineTo(rx + rw - 2, top - 4 - rh); g.moveTo(rx + 2, top - 4 - rh * 0.52); g.lineTo(rx + rw - 2, top - 4 - rh * 0.52); g.stroke();
  }

  resize();
  return {
    draw, resize,
    advance(dt) { if (T) advance(Math.min(dt, 0.05)); },
    go(i) { step = i; at = 0; level = [LOW, HIGH, HIGH, HIGH, LOW][i]; if (i === 0) level = LOW; },
    skip(s) { for (let i = 0; T && i < s * 30; i++) advance(1 / 30); },
    get step() { return step; },
    get progress() { return at / STEPS[step][1]; },
  };
}
