'use client';
import { CONTACT_EMAIL, openEmail } from '../../../lib/email';
import styles from './Own.module.css';

/*
 * Turns a few answers into an email in the visitor's own email app.
 * fields: [{ name, label, options?, placeholder?, long? }]; the first answer goes in the subject.
 */
export default function EmailForm({ business, fields }) {
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    openEmail(`${business}: ${f.get(fields[0].name)}`, Object.fromEntries(fields.map(({ name, short, label }) => [short || label, f.get(name)])));
  };
  return (
    <form className={styles.form} onSubmit={send}>
      {fields.map(({ name, label, options, placeholder, long }) => (
        <label key={name} className={long ? styles.full : undefined}>{label}
          {options ? <select name={name}>{options.map((o) => <option key={o}>{o}</option>)}</select>
            : long ? <textarea name={name} rows={4} placeholder={placeholder} />
              : <input type="text" name={name} placeholder={placeholder} autoComplete="off" />}
        </label>
      ))}
      <div className={styles.full}>
        <button type="submit" className={styles.solid}>Write my email</button>
        <p>This opens your email app with these details filled in. You can also write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      </div>
    </form>
  );
}
