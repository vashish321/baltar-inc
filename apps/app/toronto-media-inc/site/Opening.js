'use client';
import { useEffect, useRef } from 'react';
import { createFrames, followScroll } from '../../components/Scrub/play';
import styles from './Media.module.css';

/*
 * A laptop opens as you scroll, the view moves into its screen, and the website
 * on it scrolls by. On a tall phone the view ends on the site's phone layout. The laptop is a set of pictures (public/toronto-media/laptop).
 * SCREEN is where its display sits in the last one, as a share of the picture.
 */
const COUNT = { 900: 30, 1440: 59 }; // pictures in each size; phones get every other one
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
    const width = window.innerWidth > 700 && device.clientWidth * Math.min(window.devicePixelRatio, 2) > 1000 ? 1440 : 900, count = COUNT[width];
    sheet.width = width; sheet.height = width * 0.7;
    let shown = -1, scroll, m;

    const measure = () => {
      const w = device.offsetWidth, h = device.offsetHeight, W = stage.clientWidth, H = stage.clientHeight;
      const full = Math.max(W / (w * SCREEN.w), H / (h * SCREEN.h));
      m = { w, h, W, H, full, left: device.offsetLeft, top: device.offsetTop, sw: w * SCREEN.w * full, sh: h * SCREEN.h * full, tall: H > W };
      // The website is laid out at the size it ends at, then shrunk onto the laptop, so its words stay sharp.
      screen.style.width = `${m.sw}px`;
      screen.style.height = `${m.sh}px`;
      phoneSite.style.width = `${W}px`;
    };
    const paint = (t) => {
      const next = frames.nearest(Math.round(part(t, 0, 0.4) * (count - 1)));
      if (next && next.i !== shown) {
        shown = next.i;
        ctx.clearRect(0, 0, sheet.width, sheet.height);
        ctx.drawImage(next.picture, 0, 0, sheet.width, sheet.height);
        sheet.dataset.ready = 'true';
      }
      // Move in until the display fills the stage.
      const zoom = ease(part(t, 0.42, 0.68)), scale = 1 + (m.full - 1) * zoom;
      const x = (m.W / 2 - m.left - m.w * (SCREEN.x + SCREEN.w / 2) * scale) * zoom + (m.w / 2) * (1 - scale) * (1 - zoom);
      const y = (m.H / 2 - m.top - m.h * (SCREEN.y + SCREEN.h / 2) * scale) * zoom;
      device.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
      screen.style.transform = `translate(${m.left + x + m.w * SCREEN.x * scale}px, ${m.top + y + m.h * SCREEN.y * scale}px) scale(${scale / m.full})`;
      screen.style.opacity = part(zoom, 0.04, 0.3);
      const pan = ease(part(t, 0.68, 1));
      if (m.tall) {
        site.style.opacity = 1 - part(zoom, 0.6, 0.78); // one leaves before the other arrives
        phoneSite.style.opacity = part(zoom, 0.78, 0.96);
        phoneSite.style.transform = `translate(-50%, ${-((m.W * phonePage.height) / phonePage.width - m.sh) * pan}px)`;
      } else site.style.transform = `translateY(${-((m.sw * page.height) / page.width - m.sh) * pan}px)`;
      line.style.opacity = 1 - part(t, 0.13, 0.21); // out of the lid's way
      words.style.opacity = 1 - part(t, 0.42, 0.52);
      words.style.visibility = t > 0.52 ? 'hidden' : '';
    };
    const frames = createFrames({ count, url: (i) => file(width, i), ready: () => scroll?.wake() });
    scroll = followScroll(box, stage, { measure, paint });
    return () => { scroll.stop(); frames.stop(); };
  }, [page, phonePage]);

  return (
    <section className={styles.opening} ref={root}>
      <div className={styles.stage} data-part="stage">
        <div className={styles.words} data-part="words">{children}</div>
        <div className={styles.device} data-part="device">
          <picture>
            <source media="(prefers-reduced-motion: reduce), (scripting: none)" srcSet={file(1440, COUNT[1440] - 1)} />
            <img src={file(1440, 0)} srcSet={`${file(900, 0)} 900w, ${file(1440, 0)} 1440w`} sizes="(max-width: 700px) 300px, 1100px" width={1440} height={1008} alt={alt} fetchPriority="high" />
          </picture>
          <canvas aria-hidden="true" />
        </div>
        <div className={styles.screen} data-part="screen" aria-hidden="true">
          <img src={page.src} srcSet={`${page.small} 960w, ${page.src} 1920w`} sizes="100vw" width={page.width} height={page.height} alt="" fetchPriority="low" />
          <img src={phonePage.src} width={phonePage.width} height={phonePage.height} alt="" loading="lazy" className={styles.phonePage} />
        </div>
      </div>
    </section>
  );
}
