'use client';
import { useEffect, useRef } from 'react';
import { createFrames, followScroll } from './play';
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
    const box = root.current, sheet = canvas.current, ctx = sheet.getContext('2d'), stage = box.firstElementChild;
    const [w, h] = sheet.clientWidth * Math.min(window.devicePixelRatio, 2) > size[0][0] * 1.2 ? size[1] : size[0];
    [sheet.width, sheet.height] = [w, h];
    const lines = box.querySelectorAll('[data-line]');
    let shown = -1, said = 0, scroll;

    const paint = (t) => {
      const line = Math.min(lines.length - 1, Math.floor(t * lines.length));
      if (line !== said) { said = line; lines.forEach((el, i) => { el.dataset.on = i === line; }); }
      // The picture finishes a little early, so the last line has it standing still.
      const next = frames.nearest(Math.round(Math.min(1, t / 0.88) * (count - 1)));
      if (!next || next.i === shown) return;
      shown = next.i;
      ctx.clearRect(0, 0, w, h);
      ctx.drawImage(next.picture, 0, 0, w, h);
      sheet.dataset.ready = 'true';
    };
    const frames = createFrames({ count, url: (i) => file(src, w, i), ready: () => scroll?.wake() });
    scroll = followScroll(box, stage, { paint });
    return () => { scroll.stop(); frames.stop(); };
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
