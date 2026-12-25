'use client';
import { useState } from 'react';
import { money } from './money';
import styles from './Transac.module.css';

/* Made-up receipts. Prices are in cents; `free` items carry no HST. */
const RECEIPTS = [
  { shop: 'Harbour Hardware', date: 'December 19', paid: 'Debit', items: [['Cordless drill', 12999], ['Wood screws, box', 899]] },
  { shop: 'Elm Street Grocer', date: 'December 17', paid: 'Credit', items: [['Bread', 449, 'free'], ['Apples, 3 lb', 599, 'free'], ['Dish soap', 499]] },
  { shop: 'Northside Shoes', date: 'November 28', paid: 'Credit', items: [['Winter boots', 14500]] },
  { shop: 'Page & Spine', date: 'November 9', paid: 'Debit', items: [['Desk lamp', 5400], ['Notebook', 1250]] },
  { shop: 'Harbour Hardware', date: 'October 3', paid: 'Cash', items: [['Smoke alarm', 3499], ['Batteries, AA', 1199]] },
].map((r) => {
  const before = r.items.reduce((sum, [, price]) => sum + price, 0);
  const tax = Math.round(r.items.reduce((sum, [, price, free]) => sum + (free ? 0 : price), 0) * 0.13);
  return { ...r, before, tax, total: before + tax };
});

export default function Finder() {
  const [find, setFind] = useState('');
  const word = find.trim().toLowerCase();
  const shown = RECEIPTS.filter((r) => !word || [r.shop, r.date, ...r.items.map(([name]) => name)].some((s) => s.toLowerCase().includes(word)));
  return (
    <div className={styles.finder}>
      <label>Find a receipt<input type="search" value={find} onChange={(e) => setFind(e.target.value)} placeholder="Try “boots” or “hardware”" autoComplete="off" /></label>
      <p role="status" className={styles.count}>{shown.length === 1 ? '1 receipt' : `${shown.length} receipts`}</p>
      {shown.map((r) => (
        <details key={r.shop + r.date} name="receipt">
          <summary><b>{r.shop}</b><span>{r.date}</span><strong>{money(r.total)}</strong></summary>
          <dl>
            {r.items.map(([name, price]) => <div key={name}><dt>{name}</dt><dd>{money(price)}</dd></div>)}
            <div><dt>Subtotal</dt><dd>{money(r.before)}</dd></div>
            <div><dt>HST 13%</dt><dd>{money(r.tax)}</dd></div>
            <div><dt>Total, paid by {r.paid.toLowerCase()}</dt><dd>{money(r.total)}</dd></div>
          </dl>
        </details>
      ))}
      {!shown.length && <p>Nothing matches. Try an item, a shop or a month.</p>}
    </div>
  );
}
