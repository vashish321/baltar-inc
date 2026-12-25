'use client';
import { useEffect, useRef } from 'react';
import styles from './Media.module.css';

/*
 * A laptop opens as you scroll, the view moves into its screen, and the website
 * on it scrolls by. On a tall phone the view ends on the site's phone layout. The laptop is a set of pictures (public/toronto-media/laptop).
 * SCREEN is where its display sits in the last one, as a share of the picture.
 */
const COUNT = 30;
const SCREEN = { x: 0.20391, y: 0.09453, w: 0.59218, h: 0.52873 };
const file = (width, i) => `/toronto-media/laptop/${width}/${i}.webp`;
const part = (t, from, to) => Math.min(1, Math.max(0, (t - from) / (to - from)));
const ease = (t) => t * t * (3 - 2 * t);

/* page, phonePage: long pictures of the website, as { src, width, height }; page also has a `small` file. */
export default function Opening({ page, phonePage, alt, children }) {
  const root = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const box = root.current;
    const [stage, words, device, screen] = ['stage', 'words', 'device', 'screen'].map((n) => box.querySelector(`[data-part=${n}]`));
    const sheet = device.querySelector('canvas'), ctx = sheet.getContext('2d'), [site, phoneSite] = screen.children, line = words.querySelector('p');
    const width = window.innerWidth > 700 && device.clientWidth * Math.min(window.devicePixelRatio, 2) > 1000 ? 1440 : 900;
    sheet.width = width; sheet.height = width * 0.7;
    const frames = [];
    let queued = 0, shown = -1, stopped = false;

    const draw = () => {
      queued = 0;
      const { top, height } = box.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, -top / (height - window.innerHeight)));
      const want = Math.round(part(t, 0, 0.4) * (COUNT - 1));
      let best = -1;
      for (let i = 0; i < COUNT; i += 1) if (frames[i] && (best < 0 || Math.abs(i - want) < Math.abs(best - want))) best = i;
      if (best >= 0 && best !== shown) {
        shown = best;
        ctx.clearRect(0, 0, sheet.width, sheet.height);
        ctx.drawImage(frames[best], 0, 0, sheet.width, sheet.height);
        sheet.dataset.ready = 'true';
      }
      // Move in until the display fills the stage.
      const zoom = ease(part(t, 0.42, 0.68));
      const w = device.offsetWidth, h = device.offsetHeight, sw = w * SCREEN.w, sh = h * SCREEN.h;
      const full = Math.max(stage.clientWidth / sw, stage.clientHeight / sh), scale = 1 + (full - 1) * zoom;
      const x = (stage.clientWidth / 2 - device.offsetLeft - w * (SCREEN.x + SCREEN.w / 2) * scale) * zoom + (w / 2) * (1 - scale) * (1 - zoom);
      const y = (stage.clientHeight / 2 - device.offsetTop - h * (SCREEN.y + SCREEN.h / 2) * scale) * zoom;
      device.style.transform = zoom ? `translate(${x}px, ${y}px) scale(${scale})` : '';
      screen.style.opacity = part(t, 0.4, 0.46);
      const pan = ease(part(t, 0.68, 1));
      if (stage.clientHeight > stage.clientWidth) {
        phoneSite.style.width = `${stage.clientWidth / full}px`;
        site.style.opacity = 1 - part(zoom, 0.6, 0.78); // one leaves before the other arrives
        phoneSite.style.opacity = part(zoom, 0.78, 0.96);
        phoneSite.style.transform = `translate(-50%, ${-(phoneSite.offsetHeight - sh) * pan}px)`;
      } else site.style.transform = `translateY(${-(site.offsetHeight - sh) * pan}px)`;
      line.style.opacity = 1 - part(t, 0.13, 0.21); // out of the lid's way
      words.style.opacity = 1 - part(t, 0.42, 0.52);
      words.style.visibility = t > 0.52 ? 'hidden' : '';
    };
    const queue = () => { if (!queued) queued = requestAnimationFrame(draw); };

    // Every eighth picture first, then the ones between, so it moves before they all arrive.
    const order = [];
    for (const gap of [8, 4, 2, 1]) for (let i = COUNT - 1; i >= 0; i -= gap) if (!order.includes(i)) order.push(i);
    const load = async () => {
      while (order.length && !stopped) {
        const i = order.shift(), img = new Image();
        img.src = file(width, i);
        try { await img.decode(); frames[i] = img; if (frames[0] || window.scrollY > 0) queue(); } catch { /* the nearest one stands in */ }
      }
    };
    for (let n = 0; n < 4; n += 1) load();
    draw();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { stopped = true; cancelAnimationFrame(queued); window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); };
  }, []);

  return (
    <section className={styles.opening} ref={root}>
      <div className={styles.stage} data-part="stage">
        <div className={styles.words} data-part="words">{children}</div>
        <div className={styles.device} data-part="device">
          <picture>
            <source media="(prefers-reduced-motion: reduce), (scripting: none)" srcSet={file(1440, COUNT - 1)} />
            <img src={file(1440, 0)} srcSet={`${file(900, 0)} 900w, ${file(1440, 0)} 1440w`} sizes="(max-width: 700px) 300px, 1100px" width={1440} height={1008} alt={alt} fetchPriority="high" />
          </picture>
          <canvas aria-hidden="true" />
          <div className={styles.screen} data-part="screen" aria-hidden="true">
            <img src={page.src} srcSet={`${page.small} 960w, ${page.src} 1920w`} sizes="100vw" width={page.width} height={page.height} alt="" fetchPriority="low" />
            <img src={phonePage.src} width={phonePage.width} height={phonePage.height} alt="" loading="lazy" className={styles.phonePage} />
          </div>
        </div>
      </div>
    </section>
  );
}
