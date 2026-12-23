'use client';
import { useEffect, useRef } from 'react';

/*
 * Plays a figure's animation the first time it scrolls into view.
 * The finished state is the default, so nothing is hidden without JavaScript.
 */
export default function SeenOnce({ className = '', children, ...rest }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    if (el.getBoundingClientRect().top < window.innerHeight) return undefined;
    el.dataset.play = 'wait';
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.play = 'go';
        io.disconnect();
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className} {...rest}>{children}</div>;
}
