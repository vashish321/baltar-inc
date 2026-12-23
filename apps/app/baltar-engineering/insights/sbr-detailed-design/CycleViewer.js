'use client';
import { useState } from 'react';
import { CYCLE } from './project';
import styles from './Status.module.css';

const src = (name, w) => `/baltar-engineering/sbr-${name.toLowerCase()}-${w}.webp`;

export default function CycleViewer() {
  const [step, setStep] = useState(0);
  const [touched, setTouched] = useState(false);

  // The other four pictures load once someone reaches for the controls.
  const warm = () => setTouched(true);

  return (
    <div className={styles.viewer} onPointerEnter={warm} onFocus={warm} onTouchStart={warm}>
      <div className={styles.frame}>
        {CYCLE.map(([name], i) => (i === step || touched) && (
          <img
            key={name}
            src={src(name, 1500)}
            srcSet={`${src(name, 750)} 750w, ${src(name, 1500)} 1500w`}
            sizes="(max-width: 1100px) 100vw, 1100px"
            width={1500}
            height={940}
            alt={i === step ? `The tank during the ${name.toLowerCase()} step.` : ''}
            aria-hidden={i !== step}
            data-on={i === step}
          />
        ))}
      </div>
      <div className={styles.steps} role="group" aria-label="Steps in the cycle">
        {CYCLE.map(([name], i) => (
          <button key={name} type="button" aria-pressed={i === step} onClick={() => { warm(); setStep(i); }}>{name}</button>
        ))}
      </div>
      <div className={styles.explain} aria-live="polite">
        {CYCLE.map(([name, line], i) => <p key={name} data-on={i === step} aria-hidden={i !== step}>{line}</p>)}
      </div>
    </div>
  );
}
