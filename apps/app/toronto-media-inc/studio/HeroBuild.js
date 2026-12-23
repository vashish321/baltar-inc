'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';
import styles from './Studio.module.css';

/* A sample shop page that turns from a sketch into a finished site as you scroll. */
export default function HeroBuild() {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let raf = 0;
    const update = () => {
      raf = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const travel = Math.min(1, Math.max(0, (vh - box.top) / (vh * 0.82)));
      const start = Math.min(0.95, Math.max(0, (vh - (box.top + window.scrollY)) / (vh * 0.82)));
      const t = start >= 0.95 ? 1 : Math.min(1, Math.max(0, (travel - start) / (1 - start)));
      el.style.setProperty('--built', (0.44 + t * 0.56).toFixed(4));
      el.style.setProperty('--tilt', (1 - t).toFixed(4));
    };
    const queue = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
    };
  }, []);

  return (
    <figure className={styles.build} ref={root}>
      <div className={styles.browser} aria-hidden="true">
        <div className={styles.site}>
          <div className={styles.siteBar}><b>Kiln &amp; Field</b><span>Shop</span><span>Classes</span><span>Visit</span><em>Bag (2)</em></div>
          <Image src="/toronto-media/clay.webp" alt="" fill priority sizes="(max-width: 1100px) 100vw, 1100px" className={styles.sitePhoto} />
          <div className={styles.siteCopy}><strong>Made by hand, for every day.</strong><i>Shop the new glazes</i></div>
        </div>
        <svg className={styles.sketch} viewBox="0 0 1100 690" preserveAspectRatio="xMidYMid slice" fill="none" stroke="#2c4a8f" strokeWidth="1.6">
          <rect width="1100" height="690" fill="#f3f1ea" stroke="none" />
          <g stroke="#2c4a8f" strokeOpacity=".13" strokeWidth="1">
            {Array.from({ length: 27 }, (_, i) => <path key={`v${i}`} d={`M${i * 42 + 4} 0V690`} />)}
            {Array.from({ length: 17 }, (_, i) => <path key={`h${i}`} d={`M0 ${i * 42 + 2}H1100`} />)}
          </g>
          <path d="M40 34h132M850 34h50M920 34h50M990 34h70" strokeWidth="9" strokeOpacity=".32" />
          <path d="M52 190h360M52 242h300" strokeWidth="24" strokeOpacity=".32" />
          <rect x="52" y="300" width="190" height="46" rx="23" />
          <path d="M516 502c-70-60-72-182-10-237 34-31 50-38 50-75l-12-52h84l-12 52c0 37 16 44 50 75 62 55 60 177-10 237z" />
          <path d="M372 414c-40-60-36-130 12-168 22-18 30-20 28-46h56c-2 26 6 28 28 46" />
          <path d="M207 424c18 66 82 120 143 120s125-54 143-120z" /><ellipse cx="350" cy="424" rx="143" ry="24" />
          <path d="M742 366v164c0 18 144 18 144 0V366" /><ellipse cx="814" cy="366" rx="72" ry="17" />
          <path d="M40 620h1020" strokeDasharray="7 7" />
        </svg>
        <span className={styles.seam} />
      </div>
      <figcaption>Sample design. The pottery was modelled and lit in 3D for this page, so there is no stock photo in it.</figcaption>
    </figure>
  );
}
