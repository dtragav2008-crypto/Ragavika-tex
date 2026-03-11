'use client';
import { useState } from 'react';
import styles from './contact.module.css';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.message.trim()) e.message = 'Message is required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    setSubmitted(true);
  };

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOrb1} />
        <div className={styles.heroOrb2} />
        <div className={styles.heroContent}>
          <div className="section-badge">Get In Touch</div>
          <h1 className={styles.heroTitle}>
            Contact <span className="gradient-text">Ragavika Textiles</span>
          </h1>
          <p className={styles.heroSubtext}>
            Have a project in mind? We would love to hear from you. Reach out for quotes, 
            technical consultations, or any inquiries about our services.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className={styles.contactSection}>
        <div className={styles.container}>
          <div className={styles.layout}>
            {/* Info Column */}
            <div className={styles.infoCol}>
              <h2 className={styles.infoTitle}>Let's Work Together</h2>
              <p className={styles.infoDesc}>
                Reach out to our team for dyeing consultations, quotes, technical support, 
                or to schedule a factory visit. We respond to all inquiries within 24 hours.
              </p>

              <div className={styles.contactCards}>
                <div className={styles.contactCard}>
                  <div className={styles.cardIconWrap}>📍</div>
                  <div>
                    <div className={styles.cardLabel}>Factory Location</div>
                    <div className={styles.cardValue}>Ragavika Textiles<br />Tamil Nadu, India</div>
                  </div>
                </div>
                <div className={styles.contactCard}>
                  <div className={styles.cardIconWrap}>📞</div>
                  <div>
                    <div className={styles.cardLabel}>Phone Number</div>
                    <a href="tel:+91XXXXXXXXXX" className={styles.cardValue}>+91 XXXX-XXXXXX</a>
                  </div>
                </div>
                <div className={styles.contactCard}>
                  <div className={styles.cardIconWrap}>✉️</div>
                  <div>
                    <div className={styles.cardLabel}>Email Address</div>
                    <a href="mailto:info@ragavikatextiles.com" className={styles.cardValue}>info@ragavikatextiles.com</a>
                  </div>
                </div>
                <div className={styles.contactCard}>
                  <div className={styles.cardIconWrap}>🕐</div>
                  <div>
                    <div className={styles.cardLabel}>Business Hours</div>
                    <div className={styles.cardValue}>Mon – Sat: 9:00 AM – 6:00 PM<br />Sunday: Closed</div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className={styles.mapSection}>
                <div className={styles.mapLabel}>📍 Factory Location – Tamil Nadu, India</div>
                <div className={styles.mapFrame}>
                  <iframe
                    title="Ragavika Textiles location"
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126143.18584376834!2d77.77987765!3d11.34105575!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba96f7c0757aa85%3A0x1ec16a3a5f67ab9!2sErode%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1741712220000!5m2!1sen!2sin"
                    width="100%"
                    height="220"
                    style={{ border: 0, borderRadius: '14px', filter: 'invert(90%) hue-rotate(180deg)' }}
                    allowFullScreen=""
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>

            {/* Form Column */}
            <div className={styles.formCol}>
              {submitted ? (
                <div className={styles.successCard}>
                  <div className={styles.successIcon}>✅</div>
                  <h3 className={styles.successTitle}>Message Sent!</h3>
                  <p className={styles.successDesc}>Thank you for reaching out. Our team will get back to you within 24 hours.</p>
                  <button className="btn-primary" onClick={() => { setForm({ name: '', email: '', phone: '', subject: '', message: '' }); setSubmitted(false); }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <div className={styles.formCard}>
                  <h3 className={styles.formTitle}>Send Us a Message</h3>
                  <form onSubmit={handleSubmit} id="contact-form">
                    <div className={styles.gridTwo}>
                      <div className={styles.field}>
                        <label htmlFor="name" className={styles.label}>Your Name *</label>
                        <input id="name" name="name" type="text" placeholder="Full name" className={`${styles.input} ${errors.name ? styles.inputError : ''}`} value={form.name} onChange={handleChange} />
                        {errors.name && <span className={styles.error}>{errors.name}</span>}
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="email" className={styles.label}>Email Address *</label>
                        <input id="email" name="email" type="email" placeholder="your@email.com" className={`${styles.input} ${errors.email ? styles.inputError : ''}`} value={form.email} onChange={handleChange} />
                        {errors.email && <span className={styles.error}>{errors.email}</span>}
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="phone" className={styles.label}>Phone Number</label>
                        <input id="phone" name="phone" type="tel" placeholder="+91 XXXXX XXXXX" className={styles.input} value={form.phone} onChange={handleChange} />
                      </div>
                      <div className={styles.field}>
                        <label htmlFor="subject" className={styles.label}>Subject</label>
                        <input id="subject" name="subject" type="text" placeholder="How can we help?" className={styles.input} value={form.subject} onChange={handleChange} />
                      </div>
                    </div>
                    <div className={styles.field} style={{ marginTop: '16px' }}>
                      <label htmlFor="message" className={styles.label}>Your Message *</label>
                      <textarea id="message" name="message" rows={6} placeholder="Tell us about your project, requirements, or any questions..." className={`${styles.input} ${styles.textarea} ${errors.message ? styles.inputError : ''}`} value={form.message} onChange={handleChange} />
                      {errors.message && <span className={styles.error}>{errors.message}</span>}
                    </div>
                    <button type="submit" className={styles.submitBtn} id="contact-submit-btn">
                      <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send Message
                    </button>
                  </form>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
