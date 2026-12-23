'use client';
import { useState } from 'react';
import styles from './Till.module.css';
import { PROVINCES, ringUp } from './tax';

const ITEMS = [['Mug', 1800], ['Candle', 2650], ['Tote bag', 3200], ['Umbrella', 4100]];
const money = (cents) => `$${(cents / 100).toFixed(2)}`;

/* A small till. The receipt it prints turns into the one on the customer's phone. */
export default function Till() {
  const [cart, setCart] = useState([0, 1]);
  const [province, setProvince] = useState('Ontario');
  const [sent, setSent] = useState(false);

  const { subtotal, taxes, total } = ringUp(cart.map((i) => ITEMS[i][1]), province);
  const points = Math.floor(subtotal / 100);
  const toggle = (i) => { setSent(false); setCart((c) => (c.includes(i) ? c.filter((x) => x !== i) : [...c, i])); };

  return (
    <section className={styles.till} aria-label="Try a sale">
      <div className={styles.controls}>
        <div role="group" aria-label="Items">
          {ITEMS.map(([name, price], i) => <button key={name} type="button" aria-pressed={cart.includes(i)} onClick={() => toggle(i)}>{name}<span>{money(price)}</span></button>)}
        </div>
        <label>Shop in
          <select value={province} onChange={(e) => { setProvince(e.target.value); setSent(false); }}>{PROVINCES.map(([name]) => <option key={name}>{name}</option>)}</select>
        </label>
        <button type="button" className={styles.send} disabled={!cart.length} onClick={() => setSent(!sent)}>{sent ? 'Print it again' : 'Send to my phone'}</button>
      </div>

      <div className={`${styles.stage} ${sent ? styles.sent : ''}`}>
        <div className={styles.slot} aria-hidden="true" />
        <div className={styles.phone}>
          <div className={styles.receipt}>
            <p className={styles.shop}>Corner Shop<span>{province}</span></p>
            <ul>
              {cart.map((i) => <li key={i} className={styles.line}>{ITEMS[i][0]}<span>{money(ITEMS[i][1])}</span></li>)}
              {!cart.length && <li className={styles.empty}>Tap an item to add it.</li>}
            </ul>
            <ul className={styles.sums}>
              <li>Subtotal<span>{money(subtotal)}</span></li>
              {taxes.map((t) => <li key={t.name} className={styles.tax}>{t.name} {t.rate}%<span>{money(t.amount)}</span></li>)}
              <li className={styles.total}>Total<span>{money(total)}</span></li>
            </ul>
            <p className={styles.points}>{points} points earned</p>
          </div>
        </div>
      </div>

      <dl className={styles.notes} aria-live="polite">
        <div><dt>The shop keeps</dt><dd>{sent ? <>{taxes.map((t) => `${money(t.amount)} ${t.name}`).join(' and ')}, recorded and ready to export at tax time.</> : 'A tax record for every sale.'}</dd></div>
        <div><dt>The customer keeps</dt><dd>{sent ? <>A receipt that won’t fade, and {points} points.</> : 'A receipt that won’t fade.'}</dd></div>
        <p>A made-up shop. Points are one per dollar, before tax.</p>
      </dl>
    </section>
  );
}
