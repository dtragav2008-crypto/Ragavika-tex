import Link from 'next/link';
import styles from './Footer.module.css';

const services = [
  'Yarn Dyeing', 'Color Matching', 'Bulk Textile Dyeing',
  'Custom Processing', 'Sample Dyeing', 'Quality Testing',
];

const quickLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/request', label: 'Request Dyeing' },
  { href: '/portfolio', label: 'Completed Works' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.topGlow} />
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Brand */}
          <div className={styles.brandCol}>
            <div className={styles.logo}>
              <svg width="40" height="40" viewBox="0 0 36 36" fill="none">
                <circle cx="18" cy="18" r="16" stroke="url(#flg1)" strokeWidth="2" fill="rgba(200,132,30,0.1)" />
                <path d="M18 6 C18 6 8 14 8 20 C8 25.5 12.5 30 18 30 C23.5 30 28 25.5 28 20 C28 14 18 6 18 6Z" fill="url(#flg2)" opacity="0.8"/>
                <defs>
                  <linearGradient id="flg1" x1="0" y1="0" x2="36" y2="36"><stop offset="0%" stopColor="#c8841e"/><stop offset="100%" stopColor="#d4a853"/></linearGradient>
                  <linearGradient id="flg2" x1="8" y1="6" x2="28" y2="30"><stop offset="0%" stopColor="#c8841e"/><stop offset="100%" stopColor="#6b1f3a"/></linearGradient>
                </defs>
              </svg>
              <div>
                <div className={styles.logoMain}>Ragavika Textiles</div>
                <div className={styles.logoSub}>Est. Premium Yarn Dyeing</div>
              </div>
            </div>
            <p className={styles.brandDesc}>
              Founded and led by Mr. Dhanabal.J, Ragavika Textiles delivers precision yarn dyeing and textile processing with unmatched reliability and craftsmanship.
            </p>
            <div className={styles.socials}>
              {[
                { icon: '🔗', label: 'LinkedIn', href: '#' },
                { icon: '📘', label: 'Facebook', href: '#' },
                { icon: '📸', label: 'Instagram', href: '#' },
                { icon: '🐦', label: 'Twitter', href: '#' },
              ].map(s => (
                <a key={s.label} href={s.href} className={styles.socialIcon} aria-label={s.label} title={s.label}>
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className={styles.colTitle}>Quick Links</h4>
            <ul className={styles.linkList}>
              {quickLinks.map(l => (
                <li key={l.href}>
                  <Link href={l.href} className={styles.footerLink}>
                    <span className={styles.linkArrow}>›</span> {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className={styles.colTitle}>Our Services</h4>
            <ul className={styles.linkList}>
              {services.map(s => (
                <li key={s}>
                  <span className={styles.footerLink} style={{ cursor: 'default' }}>
                    <span className={styles.linkArrow}>›</span> {s}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className={styles.colTitle}>Contact Us</h4>
            <ul className={styles.contactList}>
              <li>
                <span className={styles.contactIcon}>📍</span>
                <span>Ragavika Textiles, Tamil Nadu, India</span>
              </li>
              <li>
                <span className={styles.contactIcon}>📞</span>
                <a href="tel:+91-XXXXXXXXXX" className={styles.contactLink}>+91 XXXX-XXXXXX</a>
              </li>
              <li>
                <span className={styles.contactIcon}>✉️</span>
                <a href="mailto:info@ragavikatextiles.com" className={styles.contactLink}>info@ragavikatextiles.com</a>
              </li>
              <li>
                <span className={styles.contactIcon}>🕐</span>
                <span>Mon–Sat: 9:00 AM – 6:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.divider} />

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Ragavika Textiles. All rights reserved. | Precision Yarn Dyeing Excellence.
          </p>
          <div className={styles.bottomLinks}>
            <a href="#" className={styles.bottomLink}>Privacy Policy</a>
            <a href="#" className={styles.bottomLink}>Terms of Service</a>
            <a href="#" className={styles.bottomLink}>Sitemap</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
