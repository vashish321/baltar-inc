'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import styles from './ContactUs.module.css';
import { CONTACT_EMAIL, openEmail } from '@/lib/email';
import { WEB3FORMS_ON, sendForm } from '@/lib/web3forms';

export default function ContactUsPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    description: ''
  });

  // idle, sending, sent (Web3Forms took it), emailed (the visitor's email app was opened) or failed
  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const writeEmail = () => {
    openEmail('Website enquiry', {
      Name: formData.name,
      Email: formData.email,
      Phone: formData.phone,
      Message: formData.description
    });
    setStatus('emailed');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!WEB3FORMS_ON) return writeEmail();
    if (status === 'sending') return;
    const botcheck = e.currentTarget.elements.botcheck.checked;
    setStatus('sending');
    const sent = await sendForm('Website enquiry', {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.description,
      botcheck
    });
    setStatus(sent ? 'sent' : 'failed');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className={styles.container}>
      <motion.div
        className={styles.content}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div className={styles.header} variants={itemVariants}>
          <h1 className={styles.title}>Contact Baltar Inc.</h1>
          <p className={styles.subtitle}>
            Ready to transform your business? Get in touch with our team.
          </p>
        </motion.div>

        <motion.div className={styles.formContainer} variants={itemVariants}>
          {status === 'sent' ? (
            <div className={styles.successMessage} role="status">
              <h3>Your message is sent</h3>
              <p>
                We will reply to {formData.email}. If that address is wrong, write to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
            </div>
          ) : status === 'emailed' ? (
            <motion.div
              className={styles.successMessage}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
            >
              <h3>One more step: press Send in your email app</h3>
              <p>
                Your message is filled in and ready there. If nothing opened, write to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
              </p>
              <button type="button" className={styles.submitButton} onClick={() => setStatus('idle')}>
                Back to my message
              </button>
            </motion.div>
          ) : (
            <form className={styles.form} onSubmit={handleSubmit}>
              <div className={styles.formGroup}>
                <label htmlFor="name" className={styles.label}>Full Name *</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="email" className={styles.label}>Email Address *</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={styles.input}
                  required
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="phone" className={styles.label}>Phone Number</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className={styles.input}
                />
              </div>

              <div className={styles.formGroup}>
                <label htmlFor="description" className={styles.label}>Message *</label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className={styles.textarea}
                  rows="5"
                  placeholder="Tell us about your project or how we can help..."
                  required
                />
              </div>

              {WEB3FORMS_ON && (
                <input type="checkbox" name="botcheck" style={{ display: 'none' }} tabIndex={-1} aria-hidden="true" />
              )}
              {status === 'failed' && (
                <div role="alert" className={styles.failMessage}>
                  <p>We could not confirm that your message was sent. Try again, or send it from your own email app.</p>
                  <button type="button" className={styles.submitButton} onClick={writeEmail}>Write the Email</button>
                </div>
              )}
              <motion.button
                type="submit"
                disabled={status === 'sending'}
                className={styles.submitButton}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {WEB3FORMS_ON ? (status === 'sending' ? 'Sending…' : 'Send Message') : 'Write the Email'}
              </motion.button>
              <p className={styles.subtitle}>
                {WEB3FORMS_ON
                  ? 'Your message goes to us through a form service called Web3Forms.'
                  : 'This opens your email app.'}{' '}
                See our <Link href="/privacy-policy">privacy policy</Link>.
              </p>
            </form>
          )}
        </motion.div>

        <motion.div className={styles.backLink} variants={itemVariants}>
          <Link href="/" className={styles.backButton}>
            ← Back to Home
          </Link>
        </motion.div>
      </motion.div>
    </div>
  );
}
