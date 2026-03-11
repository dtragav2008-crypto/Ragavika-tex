'use client';
import { useState, useRef } from 'react';
import Image from 'next/image';
import styles from './request.module.css';

const yarnTypes = [
  'Cotton Yarn', 'Polyester Yarn', 'Viscose/Rayon Yarn', 'Nylon Yarn',
  'Silk Yarn', 'Wool Yarn', 'Acrylic Yarn', 'Cotton-Polyester Blend',
  'Bamboo Yarn', 'Modal Yarn', 'Linen Yarn', 'Other / Custom',
];

const initialForm = {
  customerName: '', companyName: '', phone: '', email: '',
  yarnType: '', requiredColor: '', quantity: '', instructions: '',
};

export default function RequestPage() {
  const [form, setForm] = useState(initialForm);
  const [yarnImages, setYarnImages] = useState([]);
  const [colorImages, setColorImages] = useState([]);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});
  const yarnRef = useRef();
  const colorRef = useRef();

  const validate = () => {
    const e = {};
    if (!form.customerName.trim()) e.customerName = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email required';
    if (!form.yarnType) e.yarnType = 'Please select yarn type';
    if (!form.requiredColor.trim()) e.requiredColor = 'Color specification required';
    if (!form.quantity.trim() || isNaN(form.quantity)) e.quantity = 'Valid quantity required';
    return e;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(p => ({ ...p, [name]: value }));
    if (errors[name]) setErrors(p => ({ ...p, [name]: '' }));
  };

  const handleImageUpload = (e, setter, existing) => {
    const files = Array.from(e.target.files);
    const previews = files.map(f => ({
      file: f,
      url: URL.createObjectURL(f),
      name: f.name,
    }));
    setter(prev => [...prev, ...previews].slice(0, 5));
  };

  const removeImage = (setter, index) => {
    setter(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className={styles.page}>
        <div className={styles.successWrap}>
          <div className={styles.successCard}>
            <div className={styles.successIcon}>🎉</div>
            <h2 className={styles.successTitle}>Request Submitted!</h2>
            <p className={styles.successDesc}>
              Thank you, <strong>{form.customerName}</strong>! Your yarn dyeing request has been submitted. 
              Our team will review your requirements and get back to you within 24 hours at <strong>{form.email}</strong>.
            </p>
            <div className={styles.successDetails}>
              <div className={styles.detailRow}><span>Yarn Type:</span><strong>{form.yarnType}</strong></div>
              <div className={styles.detailRow}><span>Color:</span><strong>{form.requiredColor}</strong></div>
              <div className={styles.detailRow}><span>Quantity:</span><strong>{form.quantity} kg</strong></div>
            </div>
            <button className="btn-primary" onClick={() => { setForm(initialForm); setYarnImages([]); setColorImages([]); setSubmitted(false); }}>
              Submit Another Request
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOrb1} />
        <div className={styles.heroOrb2} />
        <div className={styles.heroContent}>
          <div className="section-badge">Dyeing Portal</div>
          <h1 className={styles.heroTitle}>Yarn Dyeing <span className="gradient-text">Request Portal</span></h1>
          <p className={styles.heroSubtext}>
            Fill out the form below with your yarn and color requirements. Our specialists will review 
            your request and provide a detailed quote within 24 hours.
          </p>
        </div>
      </section>

      {/* Form Section */}
      <section className={styles.formSection}>
        <div className={styles.container}>
          {/* Info Cards */}
          <div className={styles.infoGrid}>
            {[
              { icon: '⚡', title: '24hr Response', desc: 'Fast quote within one business day' },
              { icon: '🎨', title: 'Any Color', desc: 'Pantone, RAL, or custom shade matching' },
              { icon: '📦', title: 'Any Quantity', desc: 'From 500g samples to bulk orders' },
              { icon: '✅', title: 'Quality Assured', desc: 'ISO-standard testing on every batch' },
            ].map(info => (
              <div key={info.title} className={styles.infoCard}>
                <span className={styles.infoIcon}>{info.icon}</span>
                <div>
                  <div className={styles.infoTitle}>{info.title}</div>
                  <div className={styles.infoDesc}>{info.desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Form Card */}
          <div className={styles.formCard}>
            <h2 className={styles.formTitle}>Submit Your Dyeing Request</h2>
            <p className={styles.formSubtitle}>All fields marked with * are required</p>

            <form onSubmit={handleSubmit} id="dyeing-request-form">
              {/* Customer Info */}
              <div className={styles.formSection2}>
                <h3 className={styles.sectionLabel}>
                  <span className={styles.labelNum}>01</span> Customer Information
                </h3>
                <div className={styles.gridTwo}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="customerName">Customer Name *</label>
                    <input
                      id="customerName"
                      name="customerName"
                      type="text"
                      placeholder="Your full name"
                      className={`${styles.input} ${errors.customerName ? styles.inputError : ''}`}
                      value={form.customerName}
                      onChange={handleChange}
                    />
                    {errors.customerName && <span className={styles.error}>{errors.customerName}</span>}
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="companyName">Company Name</label>
                    <input
                      id="companyName"
                      name="companyName"
                      type="text"
                      placeholder="Your company (optional)"
                      className={styles.input}
                      value={form.companyName}
                      onChange={handleChange}
                    />
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="phone">Contact Number *</label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      placeholder="+91 XXXXX XXXXX"
                      className={`${styles.input} ${errors.phone ? styles.inputError : ''}`}
                      value={form.phone}
                      onChange={handleChange}
                    />
                    {errors.phone && <span className={styles.error}>{errors.phone}</span>}
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="email">Email Address *</label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      placeholder="your@email.com"
                      className={`${styles.input} ${errors.email ? styles.inputError : ''}`}
                      value={form.email}
                      onChange={handleChange}
                    />
                    {errors.email && <span className={styles.error}>{errors.email}</span>}
                  </div>
                </div>
              </div>

              {/* Dyeing Specs */}
              <div className={styles.formSection2}>
                <h3 className={styles.sectionLabel}>
                  <span className={styles.labelNum}>02</span> Dyeing Specifications
                </h3>
                <div className={styles.gridTwo}>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="yarnType">Yarn Type *</label>
                    <select
                      id="yarnType"
                      name="yarnType"
                      className={`${styles.input} ${styles.select} ${errors.yarnType ? styles.inputError : ''}`}
                      value={form.yarnType}
                      onChange={handleChange}
                    >
                      <option value="">Select yarn type...</option>
                      {yarnTypes.map(y => <option key={y} value={y}>{y}</option>)}
                    </select>
                    {errors.yarnType && <span className={styles.error}>{errors.yarnType}</span>}
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="requiredColor">Required Color / Shade *</label>
                    <input
                      id="requiredColor"
                      name="requiredColor"
                      type="text"
                      placeholder="e.g., Navy Blue, Pantone 19-4024"
                      className={`${styles.input} ${errors.requiredColor ? styles.inputError : ''}`}
                      value={form.requiredColor}
                      onChange={handleChange}
                    />
                    {errors.requiredColor && <span className={styles.error}>{errors.requiredColor}</span>}
                  </div>
                  <div className={styles.field}>
                    <label className={styles.label} htmlFor="quantity">Quantity (kg) *</label>
                    <input
                      id="quantity"
                      name="quantity"
                      type="number"
                      min="0.5"
                      placeholder="e.g., 500"
                      className={`${styles.input} ${errors.quantity ? styles.inputError : ''}`}
                      value={form.quantity}
                      onChange={handleChange}
                    />
                    {errors.quantity && <span className={styles.error}>{errors.quantity}</span>}
                  </div>
                </div>
              </div>

              {/* Image Uploads */}
              <div className={styles.formSection2}>
                <h3 className={styles.sectionLabel}>
                  <span className={styles.labelNum}>03</span> Reference Images (Optional)
                </h3>
                <div className={styles.uploadGrid}>
                  {/* Yarn Images */}
                  <div>
                    <p className={styles.uploadLabel}>🧵 Upload Yarn Reference Images</p>
                    <p className={styles.uploadHint}>Upload images of your yarn type or texture (max 5 images)</p>
                    <div
                      className={styles.dropZone}
                      onClick={() => yarnRef.current.click()}
                      role="button"
                      tabIndex={0}
                      onKeyDown={e => e.key === 'Enter' && yarnRef.current.click()}
                    >
                      <span className={styles.dropIcon}>📎</span>
                      <span className={styles.dropText}>Click to upload yarn images</span>
                      <span className={styles.dropHint}>PNG, JPG, WEBP up to 10MB</span>
                    </div>
                    <input
                      ref={yarnRef}
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ display: 'none' }}
                      onChange={e => handleImageUpload(e, setYarnImages, yarnImages)}
                      id="yarnImagesInput"
                    />
                    {yarnImages.length > 0 && (
                      <div className={styles.previewGrid}>
                        {yarnImages.map((img, i) => (
                          <div key={i} className={styles.previewItem}>
                            <img src={img.url} alt={img.name} className={styles.previewImg} />
                            <button
                              type="button"
                              className={styles.removeBtn}
                              onClick={() => removeImage(setYarnImages, i)}
                              aria-label="Remove image"
                            >×</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Color Sample Images */}
                  <div>
                    <p className={styles.uploadLabel}>🎨 Upload Color Sample Images</p>
                    <p className={styles.uploadHint}>Upload color swatches or reference shade images (max 5 images)</p>
                    <div
                      className={styles.dropZone}
                      onClick={() => colorRef.current.click()}
                      role="button"
                      tabIndex={0}
                      onKeyDown={e => e.key === 'Enter' && colorRef.current.click()}
                    >
                      <span className={styles.dropIcon}>🎨</span>
                      <span className={styles.dropText}>Click to upload color samples</span>
                      <span className={styles.dropHint}>PNG, JPG, WEBP up to 10MB</span>
                    </div>
                    <input
                      ref={colorRef}
                      type="file"
                      accept="image/*"
                      multiple
                      style={{ display: 'none' }}
                      onChange={e => handleImageUpload(e, setColorImages, colorImages)}
                      id="colorSamplesInput"
                    />
                    {colorImages.length > 0 && (
                      <div className={styles.previewGrid}>
                        {colorImages.map((img, i) => (
                          <div key={i} className={styles.previewItem}>
                            <img src={img.url} alt={img.name} className={styles.previewImg} />
                            <button
                              type="button"
                              className={styles.removeBtn}
                              onClick={() => removeImage(setColorImages, i)}
                              aria-label="Remove image"
                            >×</button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Special Instructions */}
              <div className={styles.formSection2}>
                <h3 className={styles.sectionLabel}>
                  <span className={styles.labelNum}>04</span> Special Instructions
                </h3>
                <div className={styles.field}>
                  <label className={styles.label} htmlFor="instructions">Special Dyeing Instructions (Optional)</label>
                  <textarea
                    id="instructions"
                    name="instructions"
                    rows={5}
                    placeholder="Any special requirements, finish type, fastness standards, deadline, or other notes..."
                    className={`${styles.input} ${styles.textarea}`}
                    value={form.instructions}
                    onChange={handleChange}
                  />
                </div>
              </div>

              {/* Submit */}
              <div className={styles.submitWrap}>
                <button type="submit" className={styles.submitBtn} id="dyeing-submit-btn">
                  <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                  Submit Dyeing Request
                </button>
                <p className={styles.submitNote}>Our team will respond within 24 hours with a detailed quote.</p>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}
