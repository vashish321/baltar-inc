'use client';
import { useState } from 'react';
import styles from './Transac.module.css';

const DAYS = 312; // open six days a week
const ROLL = 70; // metres on a common 80 mm till roll

export default function Paper() {
  const [count, setCount] = useState(120), [length, setLength] = useState(25);
  const metres = Math.round((count * length * DAYS) / 100);
  return (
    <div className={styles.paper}>
      <div>
        <label><span>Receipts a day</span><output>{count}</output><input type="range" min="10" max="600" step="10" value={count} onChange={(e) => setCount(+e.target.value)} /></label>
        <label><span>Length of each one</span><output>{length} cm</output><input type="range" min="8" max="60" value={length} onChange={(e) => setLength(+e.target.value)} /></label>
      </div>
      <p role="status"><strong>{metres.toLocaleString('en-CA')} metres</strong> of paper a year, or about {Math.ceil(metres / ROLL).toLocaleString('en-CA')} till rolls.</p>
      <p className={styles.small}>Based on opening six days a week and 70 metres on a roll. Some customers will still want paper, so treat this as the most you could save.</p>
    </div>
  );
}
