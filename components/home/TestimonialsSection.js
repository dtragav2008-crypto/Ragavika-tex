import styles from './TestimonialsSection.module.css';

const testimonials = [
  {
    name: 'Rajan Exports Pvt. Ltd.',
    role: 'Textile Exporter, Tirupur',
    text: 'Ragavika Textiles has been our dyeing partner for 5 years. Their color accuracy and consistency are unmatched. Every batch comes out perfect — exactly what global buyers demand.',
    rating: 5,
    avatar: '🏭',
    category: 'Textile Exporter',
  },
  {
    name: 'Meenakshi Garments',
    role: 'Garment Manufacturer, Coimbatore',
    text: 'The quality of yarn dyeing from Ragavika is exceptional. Quick turnaround, great communication, and they never compromise on quality. Highly recommended!',
    rating: 5,
    avatar: '👗',
    category: 'Garment Manufacturer',
  },
  {
    name: 'Priya Fabrics Studio',
    role: 'Fabric Designer, Chennai',
    text: 'Their sample dyeing service is invaluable for my design work. I can test colors before committing to production runs. The custom color matching is absolutely accurate.',
    rating: 5,
    avatar: '🎨',
    category: 'Fabric Designer',
  },
  {
    name: 'Sri Lakshmi Textiles',
    role: 'Cotton Yarn Manufacturer',
    text: 'We have been working with Ragavika for bulk cotton yarn dyeing. The processing is handled with utmost care and the quality testing ensures every shipment meets our standards.',
    rating: 5,
    avatar: '🧵',
    category: 'Yarn Manufacturer',
  },
];

export default function TestimonialsSection() {
  return (
    <section className={styles.section}>
      <div className={styles.bgDecor} />
      <div className={styles.container}>
        <div className={styles.header}>
          <div className="section-badge">Client Feedback</div>
          <h2 className={styles.title}>
            Trusted by <span className="gradient-text">Industry Leaders</span>
          </h2>
          <p className={styles.subtitle}>
            Hear from the garment manufacturers, textile exporters, and fabric designers who rely on 
            Ragavika Textiles for their dyeing needs.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={t.name} className={styles.card} style={{ animationDelay: `${i * 0.12}s` }}>
              <div className={styles.stars}>
                {'★'.repeat(t.rating)}
                {'☆'.repeat(5 - t.rating)}
              </div>
              <p className={styles.text}>"{t.text}"</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.avatar}</div>
                <div>
                  <div className={styles.name}>{t.name}</div>
                  <div className={styles.role}>{t.role}</div>
                </div>
              </div>
              <div className={styles.badge}>{t.category}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
