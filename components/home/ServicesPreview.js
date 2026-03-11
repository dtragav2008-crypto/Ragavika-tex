import Link from 'next/link';
import styles from './ServicesPreview.module.css';

const services = [
  {
    icon: '🎨',
    title: 'Yarn Dyeing',
    desc: 'State-of-the-art yarn dyeing using reactive, vat, and acid dyes for vibrant, long-lasting colors.',
    color: '#c8841e',
  },
  {
    icon: '🔬',
    title: 'Color Matching',
    desc: 'Precision spectrophotometric color matching to meet exact shade specifications and brand standards.',
    color: '#6b1f3a',
  },
  {
    icon: '⚙️',
    title: 'Custom Processing',
    desc: 'Tailored yarn processing solutions for specialty fibers including cotton, polyester, silk and blends.',
    color: '#0f5c5c',
  },
  {
    icon: '📦',
    title: 'Bulk Textile Dyeing',
    desc: 'High-volume dyeing operations with consistent quality across thousands of kilograms per batch.',
    color: '#c27d8e',
  },
  {
    icon: '🧪',
    title: 'Sample Dyeing',
    desc: 'Small-batch sample dyeing for designers and brands to evaluate colors before full production.',
    color: '#d4a853',
  },
  {
    icon: '✅',
    title: 'Quality Testing',
    desc: 'Comprehensive color fastness, shrinkage, and consistency testing to ISO standards.',
    color: '#7c5cbf',
  },
];

export default function ServicesPreview() {
  return (
    <section className={styles.section}>
      <div className={styles.bgDecor} />
      <div className={styles.container}>
        <div className={styles.header}>
          <div className="section-badge">What We Offer</div>
          <h2 className={styles.title}>
            Comprehensive <span className="gradient-text">Textile Services</span>
          </h2>
          <p className={styles.subtitle}>
            From precision yarn dyeing to bulk processing and quality assurance — we offer a full spectrum of 
            textile services tailored to your needs.
          </p>
        </div>

        <div className={styles.grid}>
          {services.map((s, i) => (
            <div key={s.title} className={styles.card} style={{ animationDelay: `${i * 0.1}s` }}>
              <div className={styles.cardIcon} style={{ background: `${s.color}22`, borderColor: `${s.color}44` }}>
                <span style={{ fontSize: '1.8rem' }}>{s.icon}</span>
              </div>
              <h3 className={styles.cardTitle}>{s.title}</h3>
              <p className={styles.cardDesc}>{s.desc}</p>
              <Link href="/services" className={styles.cardLink}>
                Learn More <span>→</span>
              </Link>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <Link href="/services" className="btn-primary" id="view-all-services-btn">
            View All Services
          </Link>
          <Link href="/request" className="btn-secondary" id="request-service-btn">
            Request a Service
          </Link>
        </div>
      </div>
    </section>
  );
}
