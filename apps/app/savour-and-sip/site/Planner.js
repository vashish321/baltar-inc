'use client';
import { useState } from 'react';
import { CONTACT_EMAIL, openEmail } from '../../../lib/email';
import styles from './Savour.module.css';

export default function Planner({ events, menus }) {
  const [guests, setGuests] = useState(40);
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    openEmail(`Savour & Sip: ${f.get('event')} for ${guests}`, {
      Event: f.get('event'), Guests: String(guests), Date: f.get('date'), Place: f.get('place'), Menu: f.get('menu'), Notes: f.get('notes'),
    });
  };
  return (
    <form className={styles.planner} onSubmit={send}>
      <label>What is the event?
        <select name="event">{events.map((n) => <option key={n}>{n}</option>)}</select>
      </label>
      <label>Which menu?
        <select name="menu"><option>Not sure yet</option>{menus.map((n) => <option key={n}>{n}</option>)}</select>
      </label>
      <label className={styles.wide}><span>How many guests? <output>{guests}{guests === 300 ? ' or more' : ''}</output></span>
        <input type="range" min="10" max="300" step="5" value={guests} onChange={(e) => setGuests(Number(e.target.value))} />
      </label>
      <label>When?
        <input type="date" name="date" />
      </label>
      <label>Where?
        <input type="text" name="place" placeholder="Venue or neighbourhood" autoComplete="off" />
      </label>
      <label className={styles.wide}>Anything we should know?
        <textarea name="notes" rows={3} placeholder="Allergies, halal or vegan guests, a theme" />
      </label>
      <div className={styles.wide}>
        <button type="submit" className={styles.solid}>Write my email</button>
        <p>This opens your email app with these details filled in. You can also write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      </div>
    </form>
  );
}
