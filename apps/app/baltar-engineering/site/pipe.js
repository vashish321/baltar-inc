/* Hazen-Williams for a smooth plastic pipe (C = 150), over one kilometre. size in mm, flow in litres a second. */
export function solve(size, flow) {
  const d = size / 1000, q = flow / 1000;
  return { speed: q / (Math.PI * d * d / 4), loss: (10.67 * 1000 * q ** 1.852) / (150 ** 1.852 * d ** 4.8704) };
}

const INK = '#18222c', WATER = '#2f8fc4', LIGHT = '#8fc9e8';
const HEAD = 40; // metres of pressure at the start of the pipe, which is the top of the drawing

export function createPipe(canvas) {
  const g = canvas.getContext('2d');
  let W = 0, H = 0, size = 150, flow = 20, d = 150, loss = 0, time = 0;
  const seed = (i, k) => { const v = Math.sin((i + 1) * k) * 43758.5453; return v - Math.floor(v); };
  const specks = Array.from({ length: 110 }, (_, i) => ({ x: seed(i, 12.9), y: seed(i, 78.2) * 1.8 - 0.9, r: seed(i, 39.4) }));
  loss = solve(size, flow).loss;

  const draw = () => {
    if (!W) return;
    g.clearRect(0, 0, W, H);
    const narrow = W < 700, wide = Math.min(H * 0.36, narrow ? 120 : 200);
    const bore = wide * (0.22 + 0.78 * (d - 100) / 200), wall = Math.max(5, bore * 0.07);
    const ground = H * 0.56, axis = ground + (H - ground) * 0.5, top = axis - bore / 2;
    const base = ground - 8, rise = base - H * 0.06, level = (t) => base - rise * Math.max(0, 1 - (loss * t) / HEAD);
    const tubes = narrow ? 5 : 9, at = (i) => (W * (i + 0.5)) / tubes, tw = narrow ? 11 : 15;

    // Soil
    const soil = g.createLinearGradient(0, ground, 0, H); soil.addColorStop(0, '#d9d3cd'); soil.addColorStop(1, 'rgba(217,211,205,0)');
    g.fillStyle = soil; g.fillRect(0, ground, W, H - ground);
    g.fillStyle = 'rgba(24,34,44,.14)'; specks.forEach((p, i) => { const y = ground + 12 + seed(i, 5.7) * (H - ground - 20); g.beginPath(); g.ellipse(seed(i, 91.3) * W, y, 1.5 + p.r * 3, 1 + p.r * 2, p.r * 3, 0, 7); g.fill(); });
    g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(0, ground); g.lineTo(W, ground); g.stroke();

    // Pressure line, joining the tops of the tubes
    g.setLineDash([2, 7]); g.lineCap = 'round'; g.strokeStyle = '#b8380c'; g.lineWidth = 2.5; g.beginPath();
    for (let i = 0; i <= 60; i++) g[i ? 'lineTo' : 'moveTo']((W * i) / 60, level(i / 60)); g.stroke(); g.setLineDash([]);

    // Tubes
    for (let i = 0; i < tubes; i++) {
      const x = at(i), y = level(x / W);
      g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(x - tw / 2, H * 0.03, tw, top - H * 0.03);
      g.fillStyle = WATER; g.fillRect(x - tw / 2, y, tw, top - y + wall);
      g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); g.moveTo(x - tw / 2, H * 0.03); g.lineTo(x - tw / 2, top - wall); g.moveTo(x + tw / 2, H * 0.03); g.lineTo(x + tw / 2, top - wall); g.stroke();
    }
    // Pipe, cut open
    g.fillStyle = '#56687a'; g.fillRect(0, top - wall, W, bore + wall * 2);
    const w = g.createLinearGradient(0, top, 0, top + bore); w.addColorStop(0, '#2478aa'); w.addColorStop(0.5, '#43a2d4'); w.addColorStop(1, '#2478aa');
    g.fillStyle = w; g.fillRect(0, top, W, bore);
    for (let i = 0; i < tubes; i++) { g.fillStyle = WATER; g.fillRect(at(i) - tw / 2 + 1, top - wall - 1, tw - 2, wall + 2); }
    g.strokeStyle = INK; g.lineWidth = 2; g.beginPath(); [top - wall, top + bore + wall].forEach((y) => { g.moveTo(0, y); g.lineTo(W, y); }); g.stroke();
    // Water moves fastest in the middle, and each streak is as long as its speed
    const v = solve(d, flow).speed; g.strokeStyle = LIGHT;
    specks.forEach((p) => { const f = 1 - Math.abs(p.y) ** 7, len = Math.min(120, 5 + v * f * 20), x = p.x * (W + 160) - 80, y = axis + (p.y * bore) / 2; g.globalAlpha = 0.35 + p.r * 0.55; g.lineWidth = 1.4 + p.r * 1.6; g.beginPath(); g.moveTo(x - len, y); g.lineTo(x, y); g.stroke(); }); g.globalAlpha = 1;
  };

  return {
    draw,
    resize() { const b = canvas.getBoundingClientRect(), k = Math.min(2, window.devicePixelRatio || 1); W = b.width; H = b.height; canvas.width = W * k; canvas.height = H * k; g.setTransform(k, 0, 0, k, 0, 0); },
    set(s, f, jump) { size = s; flow = f; if (jump) { d = s; loss = solve(s, f).loss; } },
    advance(dt) {
      const ease = 1 - Math.exp(-dt * 6);
      d += (size - d) * ease; loss += (Math.min(HEAD * 6, solve(size, flow).loss) - loss) * ease; time += dt;
      const v = solve(d, flow).speed;
      specks.forEach((p) => { p.x += (dt * Math.min(v, 9) * 110 * (1 - Math.abs(p.y) ** 7 * 0.9)) / (W + 160); if (p.x > 1) p.x -= 1; });
    },
  };
}
