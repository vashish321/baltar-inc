/*
 * What the scroll-played pictures share.
 *
 * followScroll: tells you how far through a tall section the visitor is, from 0
 * to 1, and glides there so each notch of a mouse wheel doesn't show as a jump.
 * createFrames: keeps the pictures close to the current one decoded and ready,
 * so none has to be unpacked in the middle of a scroll.
 */
const GLIDE = 75; // milliseconds; higher is softer and slower to catch up

export function followScroll(box, stage, { measure, paint }) {
  let from = 0, length = 1, goal = 0, at = -1, last = 0, raf = 0;

  const tick = (now) => {
    const passed = last ? Math.min(64, now - last) : 16;
    at += (goal - at) * (1 - Math.exp(-passed / GLIDE));
    if (Math.abs(goal - at) < 0.0003) at = goal;
    last = now;
    paint(at);
    raf = at === goal ? 0 : requestAnimationFrame(tick);
    if (!raf) last = 0;
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const read = () => {
    goal = Math.min(1, Math.max(0, (window.scrollY - from) / length));
    if (at < 0) at = goal;
  };
  const onScroll = () => { const was = goal; read(); if (goal !== was) wake(); };
  // Sizes are read here and nowhere else, so scrolling never waits for layout.
  const onSize = () => {
    from = box.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(stage).top) || 0);
    length = Math.max(1, box.offsetHeight - stage.offsetHeight);
    measure?.();
    read();
    wake();
  };
  const sizes = new ResizeObserver(onSize);
  sizes.observe(stage);
  sizes.observe(document.body);
  window.addEventListener('scroll', onScroll, { passive: true });
  return { wake, stop() { sizes.disconnect(); cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); } };
}

const NEAR = 8;

export function createFrames({ count, url, ready }) {
  const files = [], decoded = new Map(), busy = new Set(), leaving = new AbortController();
  let focus = 0;
  const keep = (i) => i % NEAR === 0 || i === count - 1 || Math.abs(i - focus) <= NEAR;

  const decode = async (i) => {
    if (!files[i] || decoded.has(i) || busy.has(i) || !keep(i)) return;
    busy.add(i);
    try {
      const picture = await createImageBitmap(files[i]);
      if (leaving.signal.aborted || !keep(i)) picture.close();
      else { decoded.set(i, picture); ready(); }
    } catch { /* the nearest picture stands in */ }
    busy.delete(i);
  };

  // Every eighth picture first, then the ones between, so it moves before they all arrive.
  const order = [];
  for (const gap of [8, 4, 2, 1]) for (let i = 0; i < count; i += gap) if (!order.includes(i)) order.push(i);
  const fetchNext = async () => {
    while (order.length) {
      const i = order.shift();
      try {
        const reply = await fetch(url(i), { signal: leaving.signal });
        if (reply.ok) { files[i] = await reply.blob(); decode(i); }
      } catch { if (leaving.signal.aborted) return; }
    }
  };
  for (let n = 0; n < 6; n += 1) fetchNext();

  return {
    /** The ready picture closest to this one, or undefined while none is. */
    nearest(want) {
      if (want !== focus) {
        focus = want;
        for (const [i, picture] of decoded) if (!keep(i)) { picture.close(); decoded.delete(i); }
        for (let d = 0; d <= NEAR; d += 1) { decode(want + d); decode(want - d); }
      }
      let best;
      for (const i of decoded.keys()) if (best === undefined || Math.abs(i - want) < Math.abs(best - want)) best = i;
      return best === undefined ? undefined : { i: best, picture: decoded.get(best) };
    },
    stop() { leaving.abort(); decoded.forEach((picture) => picture.close()); decoded.clear(); },
  };
}
