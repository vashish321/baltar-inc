'use client';
import { CONTACT_EMAIL, openEmail } from '../../lib/email';
import { PACKAGES } from '../components/LeModeCoComponent/packages';
import styles from './SubscribePage.module.css';

export default function BoxForm({ chosen }) {
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    openEmail(`Le Mode Co: ${f.get('box')}`, { Box: f.get('box'), Name: f.get('name'), Phone: f.get('phone'), Message: f.get('message') });
  };
  return (
    <form onSubmit={send} className={styles.subscriptionForm}>
      <div className={styles.formGroup}>
        <label htmlFor="box">Box</label>
        <select id="box" name="box" defaultValue={chosen}>
          {PACKAGES.map((pkg) => (
            <option key={pkg.name} value={pkg.name}>{`${pkg.name}, $${pkg.price} a month`}</option>
          ))}
        </select>
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="name">Your name *</label>
        <input type="text" id="name" name="name" autoComplete="name" required />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="phone">Phone number</label>
        <input type="tel" id="phone" name="phone" autoComplete="tel" />
      </div>
      <div className={styles.formGroup}>
        <label htmlFor="message">Sizes, style or questions</label>
        <textarea id="message" name="message" rows={4} />
      </div>
      <button type="submit" className={styles.submitBtn}>Write my email</button>
      <p className={styles.note}>
        This opens your email app with these details filled in. You can also write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
      </p>
    </form>
  );
}
