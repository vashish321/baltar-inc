'use client';
import { CONTACT_EMAIL, openEmail } from '../../../../lib/email';
import styles from './ContactUs.module.css';

export default function ContactUsComponent() {
  const send = (e) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    openEmail('Le Mode Co enquiry', { Name: f.get('name'), Company: f.get('company'), Phone: f.get('phone'), Message: f.get('message') });
  };
  return (
    <section className={styles.contactSection}>
      <h1 className={styles.contactTitle}>Contact</h1>

      <div className={styles.formContainer}>
        <form className={styles.contactForm} onSubmit={send}>
          <div className={styles.row}>
            <input type="text" name="name" placeholder="Name" aria-label="Name" autoComplete="name" required />
            <input type="text" name="company" placeholder="Company" aria-label="Company" autoComplete="organization" />
          </div>
          <div className={styles.row}>
            <input type="tel" name="phone" placeholder="Phone" aria-label="Phone" autoComplete="tel" />
          </div>
          <textarea name="message" className={styles.textarea} aria-label="Message" placeholder="Want to know more? Drop us a line!" required />

          <div className={styles.submitRow}>
            <button type="submit" className={styles.sendButton}>
              Write my email
            </button>
            <p>
              This opens your email app with your message filled in. You can also write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
