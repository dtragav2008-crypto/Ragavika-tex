import styles from './StatsSection.module.css';

const stats = [
  { value: '15+', label: 'Years of Experience', icon: '🏭', desc: 'Industry expertise' },
  { value: '500+', label: 'Clients Served', icon: '🤝', desc: 'Across India & exports' },
  { value: '99%', label: 'Color Accuracy', icon: '🎨', desc: 'Quality guarantee' },
  { value: '10K+', label: 'tons Processed', icon: '🧵', desc: 'Annual capacity' },
];

export default function StatsSection() {
  return (
    <section className={styles.stats}>
      <div className={styles.inner}>
        {stats.map((s, i) => (
          <div key={s.label} className={styles.statCard} style={{ animationDelay: `${i * 0.1}s` }}>
            <div className={styles.statIcon}>{s.icon}</div>
            <div className={styles.statValue}>{s.value}</div>
            <div className={styles.statLabel}>{s.label}</div>
            <div className={styles.statDesc}>{s.desc}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
