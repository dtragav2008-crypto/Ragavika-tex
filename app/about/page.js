import Image from 'next/image';
import styles from './about.module.css';

export const metadata = {
  title: 'About Us – Ragavika Textiles',
  description: 'Learn about Ragavika Textiles, our story, expertise, infrastructure, and the leadership of Mr. Dhanabal.J, Founder & Managing Director.',
};

const timeline = [
  { year: '2005', event: 'Founded by Mr. Dhanabal.J with a focus on quality yarn dyeing' },
  { year: '2009', event: 'Expanded production capacity with modern dyeing machinery' },
  { year: '2013', event: 'Introduced advanced color matching and quality testing lab' },
  { year: '2017', event: 'Achieved bulk dyeing capacity of 10,000+ tons per year' },
  { year: '2020', event: 'Launched digital customer portal for online service requests' },
  { year: '2024', event: 'Serving 500+ clients across India with ISO-standard quality' },
];

const expertise = [
  { icon: '🎨', title: 'Reactive Dyeing', desc: 'Premium cotton and natural fiber dyeing with reactive dyes for brilliant, wash-fast colors.' },
  { icon: '⚗️', title: 'Vat Dyeing', desc: 'Superior fastness properties for denim and heavy fabrics using traditional vat dye chemistry.' },
  { icon: '🧪', title: 'Acid Dyeing', desc: 'Specialized dyeing for wool, silk, and nylon with protein fiber expertise.' },
  { icon: '🔬', title: 'Disperse Dyeing', desc: 'High-temperature polyester dyeing with precision control for synthetic blends.' },
  { icon: '✨', title: 'Pigment Dyeing', desc: 'Versatile pigment applications for unique texture and surface effects.' },
  { icon: '🌿', title: 'Natural Dyeing', desc: 'Eco-friendly natural dye processing using plant-based and mineral colorants.' },
];

const machinery = [
  { name: 'HTHP Dyeing Machines', count: '12 units', desc: 'High Temperature High Pressure machines for polyester and synthetic blends' },
  { name: 'Soft Flow Dyeing', count: '8 units', desc: 'Gentle fabric movement systems for delicate fabrics and elastic yarns' },
  { name: 'Jigger Dyeing', count: '6 units', desc: 'Roll-to-roll dyeing for woven fabrics with uniform penetration' },
  { name: 'Lab Spectrophotometer', count: '2 units', desc: 'Precision color measurement for exact shade matching' },
  { name: 'Centrifugal Extractors', count: '10 units', desc: 'High-speed water extraction to reduce drying time' },
  { name: 'Hot Air Dryers', count: '5 units', desc: 'Industrial-grade drying for consistent moisture content' },
];

export default function AboutPage() {
  return (
    <div className={styles.page}>
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroBg}>
          <Image
            src="/factory_machinery.png"
            alt="Ragavika Textiles factory floor"
            fill
            style={{ objectFit: 'cover' }}
            priority
          />
          <div className={styles.heroOverlay} />
        </div>
        <div className={styles.heroContent}>
          <div className="section-badge">Our Story</div>
          <h1 className={styles.heroTitle}>
            About <span className="gradient-text">Ragavika Textiles</span>
          </h1>
          <p className={styles.heroSubtext}>
            Precision craftsmanship, technological excellence, and an unwavering commitment to quality 
            since our founding — this is the Ragavika story.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className={styles.section} style={{ background: 'linear-gradient(180deg, #080c1a 0%, #0a0f23 100%)' }}>
        <div className={styles.container}>
          <div className={styles.storyGrid}>
            <div>
              <div className="section-badge">Our Foundation</div>
              <h2 className={styles.sectionTitle}>The Ragavika Journey</h2>
              <div className="divider" />
              <p className={styles.desc}>
                Ragavika Textiles was established with a clear vision — to transform the yarn dyeing 
                industry in Tamil Nadu through precision, technology, and reliability. From our earliest 
                days, we have been committed to the highest standards of color accuracy and textile quality.
              </p>
              <p className={styles.desc}>
                Under the leadership of founder Mr. Dhanabal.J, we have grown from a regional dyeing unit 
                into a trusted partner for hundreds of manufacturers, exporters, and designers across India.
                Our growth story mirrors the growth of India's textile industry itself.
              </p>
              <p className={styles.desc}>
                Today, Ragavika Textiles operates with state-of-the-art machinery, a skilled workforce of 
                textile professionals, and a quality management system that ensures every yarn batch meets 
                exacting standards.
              </p>
            </div>

            {/* Timeline */}
            <div className={styles.timeline}>
              {timeline.map((item, i) => (
                <div key={item.year} className={styles.timelineItem}>
                  <div className={styles.timelineYear}>{item.year}</div>
                  <div className={styles.timelineDot} />
                  <div className={styles.timelineText}>{item.event}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Expertise */}
      <section className={styles.section} style={{ background: 'linear-gradient(180deg, #0a0f23 0%, #0d1117 100%)' }}>
        <div className={styles.container}>
          <div className={styles.centeredHeader}>
            <div className="section-badge">Textile Expertise</div>
            <h2 className={styles.sectionTitle}>Dyeing Technologies<br/>We <span className="gradient-text">Master</span></h2>
            <p className={styles.subtitle}>Specialized knowledge across the full spectrum of industrial dyeing processes and fiber types.</p>
          </div>
          <div className={styles.expertiseGrid}>
            {expertise.map(e => (
              <div key={e.title} className={styles.expertiseCard}>
                <div className={styles.expertiseIcon}>{e.icon}</div>
                <h3 className={styles.expertiseTitle}>{e.title}</h3>
                <p className={styles.expertiseDesc}>{e.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Machinery */}
      <section className={styles.section} style={{ background: 'linear-gradient(180deg, #0d1117 0%, #0a0f23 100%)' }}>
        <div className={styles.container}>
          <div className={styles.machineryGrid}>
            <div>
              <div className="section-badge">Infrastructure</div>
              <h2 className={styles.sectionTitle}>World-Class<br/><span className="gradient-text">Machinery & Facility</span></h2>
              <div className="divider" />
              <p className={styles.desc}>
                Our production facility spans over 50,000 sq ft, equipped with the latest textile 
                processing machinery sourced from leading global manufacturers. We continuously invest 
                in technology upgrades to maintain our competitive edge.
              </p>
              <div className={styles.facilityStats}>
                {[
                  { v: '50,000', u: 'sq ft', l: 'Factory Area' },
                  { v: '200+', u: 'staff', l: 'Skilled Workforce' },
                  { v: '40+', u: 'units', l: 'Total Machines' },
                ].map(s => (
                  <div key={s.l} className={styles.facilityStat}>
                    <span className={styles.facilityVal}>{s.v}</span>
                    <span className={styles.facilityUnit}>{s.u}</span>
                    <span className={styles.facilityLabel}>{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className={styles.machineryList}>
              {machinery.map(m => (
                <div key={m.name} className={styles.machineCard}>
                  <div className={styles.machineHeader}>
                    <span className={styles.machineName}>{m.name}</span>
                    <span className={styles.machineCount}>{m.count}</span>
                  </div>
                  <p className={styles.machineDesc}>{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className={styles.section} style={{ background: 'linear-gradient(180deg, #0a0f23 0%, #080c1a 100%)' }}>
        <div className={styles.container}>
          <div className={styles.centeredHeader}>
            <div className="section-badge">Leadership</div>
            <h2 className={styles.sectionTitle}>The Visionary <span className="gradient-text">Behind Ragavika</span></h2>
          </div>
          <div className={styles.leaderCard}>
            <div className={styles.leaderImageWrap}>
              <Image
                src="/leader_portrait.png"
                alt="Mr. Dhanabal.J – Founder & Managing Director of Ragavika Textiles"
                width={280}
                height={320}
                style={{ objectFit: 'cover', borderRadius: '20px', width: '100%', height: 'auto' }}
              />
            </div>
            <div className={styles.leaderInfo}>
              <div className={styles.leaderBadge}>Founder & Managing Director</div>
              <h3 className={styles.leaderName}>Mr. Dhanabal.J</h3>
              <div className="divider" />
              <p className={styles.leaderBio}>
                With over 15 years of deep expertise in the textile industry, Mr. Dhanabal.J founded 
                Ragavika Textiles with a mission to bring precision dyeing and reliable processing to 
                India's garment and textile manufacturers.
              </p>
              <p className={styles.leaderBio}>
                His leadership philosophy centers on three pillars: <strong>Quality First</strong>, 
                <strong> Continuous Innovation</strong>, and <strong> Customer Partnership</strong>. 
                Under his guidance, Ragavika has become synonymous with color accuracy and processing excellence.
              </p>
              <p className={styles.leaderBio}>
                Mr. Dhanabal.J actively oversees production quality, technology investments, and customer 
                relationships, ensuring that every project receives the personal attention it deserves.
              </p>
              <div className={styles.leaderQuote}>
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 24 24" style={{ color: '#c8841e', flexShrink: 0, marginTop: '2px' }}>
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
                </svg>
                <p>"Every thread we dye carries our commitment to excellence. Quality is not just our promise — it is our identity."</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
