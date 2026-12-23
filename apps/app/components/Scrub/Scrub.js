'use client';
import { useEffect, useRef } from 'react';
import styles from './Scrub.module.css';

/*
 * A picture that plays as you scroll. The section is taller than the screen and
 * its contents stay put while the frames go by.
 *
 * Frames live in public/ as <src>/<width>/<number>.webp, from 0 to count - 1.
 * `rest` is the frame shown to people who prefer less motion.
 * `steps` are the lines that follow the opening words, in order.
 */
const file = (src, width, i) => `${src}/${width}/${i}.webp`;

export default function Scrub({ src, count, rest, size, alt, steps, children }) {
  const root = useRef(null), canvas = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const box = root.current, sheet = canvas.current, ctx = sheet.getContext('2d');
    const width = sheet.clientWidth * Math.min(window.devicePixelRatio, 2) > size[0][0] * 1.2 ? size[1] : size[0];
    [sheet.width, sheet.height] = width;
    const frames = [], lines = box.querySelectorAll('[data-line]');
    let queued = 0, shown = -1, stopped = false;

    const draw = () => {
      queued = 0;
      const { top, height } = box.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
      const line = Math.min(lines.length - 1, Math.floor(t * lines.length));
      lines.forEach((el, i) => { el.dataset.on = i === line; });
      // The picture finishes a little early, so the last line has it standing still.
      const want = Math.round(Math.min(1, t / 0.88) * (count - 1));
      let best = -1;
      for (let i = 0; i < count; i += 1) if (frames[i] && (best < 0 || Math.abs(i - want) < Math.abs(best - want))) best = i;
      if (best < 0 || best === shown) return;
      shown = best;
      ctx.clearRect(0, 0, sheet.width, sheet.height);
      ctx.drawImage(frames[best], 0, 0, sheet.width, sheet.height);
      sheet.dataset.ready = 'true';
    };
    const queue = () => { if (!queued) queued = requestAnimationFrame(draw); };

    // Every eighth frame first, then the ones between, so scrolling works before they all arrive.
    const order = [];
    for (const gap of [8, 4, 2, 1]) for (let i = 0; i < count; i += gap) if (!order.includes(i)) order.push(i);
    const load = async () => {
      while (order.length && !stopped) {
        const i = order.shift(), img = new Image();
        img.src = file(src, width[0], i);
        try { await img.decode(); frames[i] = img; queue(); } catch { /* the nearest frame stands in */ }
      }
    };
    for (let n = 0; n < 4; n += 1) load();

    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { stopped = true; cancelAnimationFrame(queued); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, [src, count, size]);

  const big = size[1];
  return (
    <section className={styles.scrub} ref={root}>
      <div className={styles.stage}>
        <div className={styles.words}>
          <div data-line="" data-on="true">{children}</div>
          {steps.map((s) => <p key={s} data-line="" data-on="false">{s}</p>)}
        </div>
        <div className={styles.picture} style={{ aspectRatio: `${big[0]} / ${big[1]}` }}>
          <picture>
            <source media="(prefers-reduced-motion: reduce)" srcSet={file(src, big[0], rest)} />
            <img src={file(src, big[0], 0)} width={big[0]} height={big[1]} alt={alt} fetchPriority="high" />
          </picture>
          <canvas ref={canvas} aria-hidden="true" />
        </div>
      </div>
    </section>
  );
}
