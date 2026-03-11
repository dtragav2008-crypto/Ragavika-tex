import Image from 'next/image';
import Link from 'next/link';
import styles from './AboutSnippet.module.css';

export default function AboutSnippet() {
  return (
    <section className={styles.about}>
      <div className={styles.container}>
        <div className={styles.imageCol}>
          <div className={styles.imageWrap}>
            <Image
              src="/dyeing_process.png"
              alt="Yarn dyeing process at Ragavika Textiles"
              fill
              style={{ objectFit: 'cover', borderRadius: '24px' }}
              quality={85}
            />
            <div className={styles.imageOverlay} />
          </div>
          <div className={styles.experience}>
            <div className={styles.expNumber}>15<span>+</span></div>
            <div className={styles.expText}>Years of<br/>Textile Excellence</div>
          </div>
        </div>

        <div className={styles.textCol}>
          <div className="section-badge">Our Story</div>
          <h2 className={styles.title}>
            Crafting Colors with<br />
            <span className="gradient-text">Precision & Passion</span>
          </h2>
          <div className="divider" />
          <p className={styles.desc}>
            Ragavika Textiles was born from a deep passion for the art and science of yarn dyeing. 
            Founded by Mr. Dhanabal.J, we started with a simple mission: to bring world-class color 
            precision to Indian textile manufacturers.
          </p>
          <p className={styles.desc}>
            Over the years, we have grown into a comprehensive textile processing facility, serving 
            garment manufacturers, exporters, and fabric designers across India with reliable 
            quality and unmatched consistency.
          </p>

          <div className={styles.highlights}>
            {[
              { icon: '🎨', text: 'Advanced Color Matching Technology' },
              { icon: '🏭', text: 'ISO-Standard Processing Facility' },
              { icon: '✅', text: 'Zero-Defect Quality Commitment' },
              { icon: '🚀', text: 'Fast Turnaround & Bulk Capacity' },
            ].map(h => (
              <div key={h.text} className={styles.highlight}>
                <span className={styles.highlightIcon}>{h.icon}</span>
                <span>{h.text}</span>
              </div>
            ))}
          </div>

          <Link href="/about" className="btn-primary" id="about-learn-btn">
            Discover Our Story
          </Link>
        </div>
      </div>
    </section>
  );
}
