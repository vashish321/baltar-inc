'use client';
import { useState } from 'react';
import Picture from '../../components/Site/Picture';
import styles from './Media.module.css';

const LOOKS = [
  { id: 'furniture', label: 'Furniture maker', name: 'Alder & Rye', line: 'One table. Four generations.', go: 'See the collection', nav: ['Tables', 'Seating', 'Workshop'], src: '/toronto-media/table' },
  { id: 'architect', label: 'Architect', name: 'Studio Marlowe', line: 'Houses shaped by light.', go: 'View projects', nav: ['Projects', 'Practice', 'Contact'], src: '/toronto-media/arches' },
  { id: 'restaurant', label: 'Restaurant', name: 'Lantern Row', line: 'Dinner from five, seven nights.', go: 'Reserve', nav: ['Menu', 'Drinks', 'Reserve'], src: '/toronto-media/evening' },
];

/* Visitors type a business name and see it on three sample websites. */
export default function YourName() {
  const [at, setAt] = useState(0);
  const [typed, setTyped] = useState('');
  return (
    <div className={styles.yours}>
      <div className={styles.ask}>
        <label>Your business name<input type="text" value={typed} maxLength={22} placeholder="Type it here" autoComplete="off" onChange={(e) => setTyped(e.target.value)} /></label>
        <div role="group" aria-label="Kind of business">{LOOKS.map((l, i) => <button key={l.id} type="button" aria-pressed={i === at} onClick={() => setAt(i)}>{l.label}</button>)}</div>
      </div>
      <div className={styles.samples}>
        {LOOKS.map((l, i) => {
          const name = typed.trim() || l.name;
          return (
            <div key={l.id} className={styles.sample} data-look={l.id} data-on={i === at} role="img" aria-hidden={i !== at} aria-label={`A sample ${l.label.toLowerCase()} website for ${name}`}>
              <Picture src={l.src} widths={[900, 1600]} width={1600} height={1000} sizes="(max-width: 1200px) 100vw, 1160px" />
              <div className={styles.top}><b>{name}</b>{l.nav.map((n) => <span key={n}>{n}</span>)}</div>
              <strong>{l.id === 'architect' ? name : l.line}</strong>
              <em>{l.id === 'architect' ? l.line : l.go}</em>
            </div>
          );
        })}
      </div>
    </div>
  );
}
