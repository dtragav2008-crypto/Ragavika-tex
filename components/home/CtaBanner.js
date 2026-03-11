import Link from 'next/link';
import styles from './CtaBanner.module.css';

export default function CtaBanner() {
  return (
    <section className={styles.cta}>
      <div className={styles.inner}>
        <div className={styles.orb1} />
        <div className={styles.orb2} />
        <div className={styles.content}>
          <h2 className={styles.title}>
            Ready to Elevate Your<br />
            <span className={styles.highlight}>Yarn Dyeing Quality?</span>
          </h2>
          <p className={styles.desc}>
            Join hundreds of satisfied clients across India. Submit your dyeing request today and 
            experience the Ragavika Textiles difference.
          </p>
          <div className={styles.actions}>
            <Link href="/request" className="btn-primary" id="cta-request-btn">
              🎨 Request Yarn Dyeing
            </Link>
            <Link href="/contact" className="btn-secondary" id="cta-contact-btn">
              Contact Our Team
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
