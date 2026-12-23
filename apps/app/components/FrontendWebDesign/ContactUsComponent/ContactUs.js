'use client';

import styles from './ContactUs.module.css';
import { useState } from 'react';
import { CONTACT_EMAIL, openEmail } from '@/lib/email';

export default function ContactUsComponent() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    websiteType: '',
    budget: '',
    message: '',
  });

  const [showModal, setShowModal] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    openEmail('Website quote request', {
      Name: form.name,
      Email: form.email,
      Phone: form.phone,
      Company: form.company,
      'Website type': form.websiteType,
      Budget: form.budget,
      Message: form.message,
    });
    setShowModal(true);
  };

  return (
    <section className={styles.contactSection}>
      <div className={styles.wrapper}>
        <h1 className={styles.title}>Let’s Work Together</h1>
        <p className={styles.subtitle}>
          Got an idea, project or partnership in mind? Reach out and let’s make it real.
        </p>

        <form className={styles.form} onSubmit={handleSubmit}>
          <div className={styles.inputGroup}>
            <input
              type="text"
              name="name"
              aria-label="Full name"
              placeholder="Full Name"
              className={styles.input}
              value={form.name}
              onChange={handleChange}
              required
            />
            <span className={styles.focusBorder}></span>
          </div>

          <div className={styles.inputGroup}>
            <input
              type="email"
              name="email"
              aria-label="Email"
              placeholder="Email"
              className={styles.input}
              value={form.email}
              onChange={handleChange}
              required
            />
            <span className={styles.focusBorder}></span>
          </div>

          <div className={styles.inputGroup}>
            <input
              type="tel"
              name="phone"
              aria-label="Phone number"
              placeholder="Phone Number"
              className={styles.input}
              value={form.phone}
              onChange={handleChange}
            />
            <span className={styles.focusBorder}></span>
          </div>

          <div className={styles.inputGroup}>
            <input
              type="text"
              name="company"
              aria-label="Company name"
              placeholder="Company Name (Optional)"
              className={styles.input}
              value={form.company}
              onChange={handleChange}
            />
            <span className={styles.focusBorder}></span>
          </div>

          <div className={styles.inputGroup}>
            <select
              name="websiteType"
              aria-label="Website type"
              className={styles.input}
              value={form.websiteType}
              onChange={handleChange}
              required
            >
              <option value="">Select Website Type</option>
              <option value="business">Business Website</option>
              <option value="ecommerce">E-commerce Store</option>
              <option value="portfolio">Portfolio/Personal</option>
              <option value="blog">Blog/Content Site</option>
              <option value="nonprofit">Non-profit</option>
              <option value="other">Other</option>
            </select>
            <span className={styles.focusBorder}></span>
          </div>

          <div className={styles.inputGroup}>
            <select
              name="budget"
              aria-label="Budget"
              className={styles.input}
              value={form.budget}
              onChange={handleChange}
            >
              <option value="">Select Budget Range</option>
              <option value="500-1000">$500 - $1,000</option>
              <option value="1000-2500">$1,000 - $2,500</option>
              <option value="2500-5000">$2,500 - $5,000</option>
              <option value="5000+">$5,000+</option>
              <option value="discuss">Let's Discuss</option>
            </select>
            <span className={styles.focusBorder}></span>
          </div>

          <div className={styles.inputGroup}>
            <textarea
              name="message"
              aria-label="Message"
              rows="5"
              placeholder="Tell us about your project..."
              className={`${styles.input} ${styles.textarea}`}
              value={form.message}
              onChange={handleChange}
              required
            />
            <span className={styles.focusBorder}></span>
          </div>

          <button type="submit" className={styles.button}>
            Write the Email
          </button>
        </form>
      </div>

      {/* Success Modal */}
      {showModal && (
        <div className={styles.modalOverlay}>
          <div className={styles.successModal}>
            <div className={styles.modalIcon}>🚀</div>
            <h3>One more step: press Send in your email app</h3>
            <p>Your request is filled in and ready there. If nothing opened, write to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
            <div className={styles.modalActions}>
              <button
                className={styles.modalCloseButton}
                onClick={() => setShowModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
