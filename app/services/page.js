import Link from 'next/link';
import styles from './services.module.css';

export const metadata = {
  title: 'Services – Ragavika Textiles',
  description: 'Explore our full range of yarn dyeing, color matching, bulk processing, and textile finishing services.',
};

const services = [
  {
    icon: '🎨',
    title: 'Yarn Dyeing',
    desc: 'Our flagship service — precision yarn dyeing using reactive, vat, acid, and disperse dye systems. We handle cotton, polyester, silk, wool, linen, and all major blends with superior color saturation and wash-fastness.',
    features: ['Reactive & Vat Dyes', 'Acid & Disperse Dyes', 'All fiber types', 'Bulk & small batches'],
    color: '#c8841e',
    gradient: 'linear-gradient(135deg, rgba(200,132,30,0.15), rgba(200,132,30,0.03))',
  },
  {
    icon: '🔬',
    title: 'Color Matching Services',
    desc: 'Achieve exact shade reproduction using advanced spectrophotometry and recipe management software. We match Pantone, brand-specific, and custom shades with ΔE < 0.5 accuracy for critical applications.',
    features: ['ΔE < 0.5 accuracy', 'Pantone matching', 'Brand shade replication', 'Digital recipe management'],
    color: '#6b1f3a',
    gradient: 'linear-gradient(135deg, rgba(107,31,58,0.15), rgba(107,31,58,0.03))',
  },
  {
    icon: '⚙️',
    title: 'Custom Yarn Processing',
    desc: 'Tailored processing solutions for specialty and technical yarns. From mercerizing and singeing to caustic treatment and bleaching — we offer the full range of pre-dyeing and post-dyeing processing.',
    features: ['Mercerizing', 'Singeing & Bleaching', 'Caustic treatment', 'Enzyme washing'],
    color: '#0f5c5c',
    gradient: 'linear-gradient(135deg, rgba(15,92,92,0.15), rgba(15,92,92,0.03))',
  },
  {
    icon: '📦',
    title: 'Bulk Textile Dyeing',
    desc: 'High-capacity production dyeing for industrial quantities. Our facility can process up to 10,000+ tons per year with consistent quality, color uniformity, and batch-to-batch reproducibility.',
    features: ['10,000+ tons/year', 'Batch consistency', 'Production tracking', 'Lot-to-lot matching'],
    color: '#c27d8e',
    gradient: 'linear-gradient(135deg, rgba(194,125,142,0.15), rgba(194,125,142,0.03))',
  },
  {
    icon: '🧪',
    title: 'Sample Dyeing for Designers',
    desc: 'Small-batch and sample dyeing service designed for fashion designers, fabric studios, and brands evaluating color options before large production orders. Fast turnaround, exact records kept for reproduction.',
    features: ['Minimum 500g batches', '3-5 day turnaround', 'Color card creation', 'Reproducible records'],
    color: '#d4a853',
    gradient: 'linear-gradient(135deg, rgba(212,168,83,0.15), rgba(212,168,83,0.03))',
  },
  {
    icon: '✅',
    title: 'Quality Testing & Color Consistency',
    desc: 'Comprehensive quality assurance testing to industry and ISO standards. Includes color fastness to washing, rubbing, light, and perspiration — plus shade approval before dispatch.',
    features: ['ISO color fastness tests', 'Spectral analysis', 'Shade approval cards', 'Quality certificates'],
    color: '#7c5cbf',
    gradient: 'linear-gradient(135deg, rgba(124,92,191,0.15), rgba(124,92,191,0.03))',
  },
  {
    icon: '✨',
    title: 'Textile Finishing Services',
    desc: 'Post-dyeing finishing to enhance fabric handle, appearance, and performance. Services include softening, anti-pilling, moisture management, wrinkle resistance, and antimicrobial finishing.',
    features: ['Softening', 'Anti-pilling', 'Moisture management', 'Antimicrobial finish'],
    color: '#3a7fbf',
    gradient: 'linear-gradient(135deg, rgba(58,127,191,0.15), rgba(58,127,191,0.03))',
  },
  {
    icon: '🌿',
    title: 'Eco-Friendly Dyeing',
    desc: 'Sustainable dyeing processes using low-impact reactive dyes, reduced water consumption, and effluent treatment to meet environmental compliance requirements for eco-conscious brands.',
    features: ['Low-impact dyes', 'Reduced water use', 'ETP compliant', 'GOTS compatible'],
    color: '#2d7a4f',
    gradient: 'linear-gradient(135deg, rgba(45,122,79,0.15), rgba(45,122,79,0.03))',
  },
];

export default function ServicesPage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroOrb1} />
        <div className={styles.heroOrb2} />
        <div className={styles.heroContent}>
          <div className="section-badge">What We Offer</div>
          <h1 className={styles.heroTitle}>
            Our <span className="gradient-text">Textile Services</span>
          </h1>
          <p className={styles.heroSubtext}>
            Comprehensive yarn dyeing and textile processing solutions crafted for precision, 
            consistency, and industry-leading quality standards.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className={styles.servicesSection}>
        <div className={styles.container}>
          <div className={styles.grid}>
            {services.map((s, i) => (
              <div key={s.title} className={styles.card} id={`service-${s.title.replace(/\s+/g, '-').toLowerCase()}`}>
                <div className={styles.cardBg} style={{ background: s.gradient }} />
                <div className={styles.cardBorder} style={{ borderColor: `${s.color}30` }} />
                
                <div className={styles.cardIconWrap} style={{ background: `${s.color}18`, boxShadow: `0 0 20px ${s.color}20` }}>
                  <span className={styles.cardIcon}>{s.icon}</span>
                </div>
                
                <h2 className={styles.cardTitle}>{s.title}</h2>
                <p className={styles.cardDesc}>{s.desc}</p>
                
                <ul className={styles.features}>
                  {s.features.map(f => (
                    <li key={f} className={styles.feature}>
                      <span className={styles.featureCheck} style={{ color: s.color }}>✓</span> {f}
                    </li>
                  ))}
                </ul>
                
                <Link href="/request" className={styles.requestBtn} style={{ '--accent': s.color }}>
                  Request Service <span>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.cta}>
            <h2 className={styles.ctaTitle}>Ready to Start Your <span className="gradient-text">Dyeing Project?</span></h2>
            <p className={styles.ctaDesc}>Submit your requirements through our portal and our team will respond within 24 hours with a detailed quote.</p>
            <div className={styles.ctaBtns}>
              <Link href="/request" className="btn-primary" id="services-request-btn">Submit Dyeing Request</Link>
              <Link href="/contact" className="btn-secondary" id="services-contact-btn">Talk to Our Team</Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
