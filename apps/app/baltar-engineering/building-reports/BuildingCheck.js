'use client';
import { useState } from 'react';
import styles from './BuildingCheck.module.css';

const FLOOR = 10000; // square feet drawn as one full floor
const FLOORS = 12, HIGH = 30, WIDE = 420;
const count = (n) => n.toLocaleString('en-CA');

// Sizes from Toronto Municipal Code § 367-2.1 and 367-2.2, and Ontario Regulation 506/18.
const answer = (size) => {
  if (size < 10000) return ['No report needed', 'The by-law starts at 10,000 square feet (929 square metres).', 'Nobody', 'None'];
  if (size < 50000) return ['New in 2027', 'Your first report covers the energy and water the building used in 2026.', 'The City', 'July 2, 2027'];
  if (size < 100000) return ['Already required', 'Buildings this size have reported to the City since 2024. Most also report to Ontario by July 1.', 'The City and Ontario', 'July 1 and 2, 2027'];
  return ['Required, with a check', 'A certified professional must also verify the figures in the first year and every fifth year after that.', 'The City and Ontario', 'July 1 and 2, 2027'];
};

/* Slide the size of a building and see whether it has to report. */
export default function BuildingCheck() {
  const [size, setSize] = useState(25000);
  const [word, why, who, due] = answer(size);

  return (
    <div className={styles.check}>
      <svg className={styles.building} viewBox={`0 0 ${WIDE} ${FLOORS * HIGH + 4}`} preserveAspectRatio="xMinYMax meet" role="img" aria-label={`A building of ${count(size)} square feet.`}>
        <defs>
          <pattern id="windows" width="30" height={HIGH} patternUnits="userSpaceOnUse" y="4">
            <rect x="8" y="8" width="14" height="14" rx="1.5" fill="#ffd9a0" />
          </pattern>
        </defs>
        {Array.from({ length: FLOORS }, (_, i) => {
          const part = Math.max(0, Math.min(1, size / FLOOR - i));
          const y = (FLOORS - 1 - i) * HIGH + 4;
          return (
            <g key={i} className={styles.floor}>
              <rect y={y} height={HIGH - 2} width={WIDE} fill="var(--line)" opacity="0.45" />
              <rect y={y} height={HIGH - 2} style={{ width: WIDE * part }} fill="var(--ink)" />
              <rect y={y} height={HIGH - 2} style={{ width: WIDE * part }} fill="url(#windows)" />
            </g>
          );
        })}
        <rect y={FLOORS * HIGH + 2} width={WIDE} height="2" fill="var(--soft)" />
      </svg>
      <div className={styles.side}>
        <label><span>Building size <output>{count(size)} sq ft</output></span>
          <input type="range" min="5000" max="120000" step="1000" value={size} onChange={(e) => setSize(Number(e.target.value))} aria-valuetext={`${count(size)} square feet`} />
        </label>
        <p className={styles.answer} aria-live="polite"><strong>{word}.</strong> {why}</p>
        <dl>
          <div><dt>Report to</dt><dd>{who}</dd></div>
          <div><dt>Next deadline</dt><dd>{due}</dd></div>
        </dl>
      </div>
    </div>
  );
}
