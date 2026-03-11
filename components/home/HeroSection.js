'use client';
import Image from 'next/image';
import Link from 'next/link';
import styles from './HeroSection.module.css';

export default function HeroSection() {
  return (
    <section className={styles.hero}>
      {/* Background Image */}
      <div className={styles.bgImage}>
        <Image
          src="/hero_yarn.png"
          alt="Colorful yarn spools representing Ragavika Textiles dyeing excellence"
          fill
          style={{ objectFit: 'cover', objectPosition: 'center' }}
          priority
          quality={90}
        />
      </div>
      {/* Overlays */}
      <div className={styles.overlay} />
      <div className={styles.overlayGradient} />

      {/* Floating orbs */}
      <div className={`${styles.orb} ${styles.orbAmber}`} />
      <div className={`${styles.orb} ${styles.orbBurgundy}`} />
      <div className={`${styles.orb} ${styles.orbTeal}`} />

      {/* Content */}
      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Premium Textile Processing Since Inception
        </div>

        <h1 className={styles.headline}>
          Precision Yarn Dyeing<br />
          <span className={styles.gradientText}>and Textile Processing</span><br />
          Excellence
        </h1>

        <p className={styles.subtext}>
          Ragavika Textiles brings cutting-edge yarn dyeing technology together with decades of craftsmanship
          to deliver superior color accuracy, consistency, and textile quality for global manufacturers.
        </p>

        <div className={styles.ctaGroup}>
          <Link href="/request" className="btn-primary" id="hero-request-btn">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Request Yarn Dyeing
          </Link>
          <Link href="/portfolio" className="btn-secondary" id="hero-portfolio-btn">
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            View Completed Works
          </Link>
          <Link href="/services" className="btn-secondary" id="hero-services-btn">
            Explore Services
          </Link>
        </div>

        {/* Founder mention */}
        <div className={styles.founderCard}>
          <div className={styles.founderQuote}>
            <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#c8841e', flexShrink: 0 }}>
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <p>
              <strong>Founded and led by Mr. Dhanabal.J</strong>, Ragavika Textiles is committed to delivering
              high-quality yarn dyeing solutions with precision and reliability.
            </p>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollMouse}>
          <div className={styles.scrollWheel} />
        </div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
}
