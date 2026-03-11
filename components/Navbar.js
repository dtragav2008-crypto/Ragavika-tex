'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import styles from './Navbar.module.css';

const navLinks = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About Us' },
  { href: '/services', label: 'Services' },
  { href: '/request', label: 'Request Dyeing' },
  { href: '/portfolio', label: 'Completed Works' },
  { href: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState('/');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll);
    if (typeof window !== 'undefined') setActiveLink(window.location.pathname);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        {/* Logo */}
        <Link href="/" className={styles.logo}>
          <div className={styles.logoIcon}>
            <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
              <circle cx="18" cy="18" r="16" stroke="url(#lg1)" strokeWidth="2" fill="rgba(200,132,30,0.1)" />
              <path d="M18 6 C18 6 8 14 8 20 C8 25.5 12.5 30 18 30 C23.5 30 28 25.5 28 20 C28 14 18 6 18 6Z" fill="url(#lg2)" opacity="0.8"/>
              <path d="M14 18 C16 14 20 14 22 18 C24 22 22 26 18 26 C14 26 12 22 14 18Z" fill="url(#lg3)" opacity="0.6"/>
              <defs>
                <linearGradient id="lg1" x1="0" y1="0" x2="36" y2="36">
                  <stop offset="0%" stopColor="#c8841e"/>
                  <stop offset="100%" stopColor="#d4a853"/>
                </linearGradient>
                <linearGradient id="lg2" x1="8" y1="6" x2="28" y2="30">
                  <stop offset="0%" stopColor="#c8841e"/>
                  <stop offset="100%" stopColor="#6b1f3a"/>
                </linearGradient>
                <linearGradient id="lg3" x1="12" y1="14" x2="24" y2="26">
                  <stop offset="0%" stopColor="#d4a853"/>
                  <stop offset="100%" stopColor="#c27d8e"/>
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className={styles.logoText}>
            <span className={styles.logoMain}>Ragavika</span>
            <span className={styles.logoSub}>Textiles</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <ul className={styles.navLinks}>
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`${styles.navLink} ${activeLink === href ? styles.active : ''}`}
                onClick={() => setActiveLink(href)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className={styles.navCta}>
          <Link href="/request" className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.875rem' }}>
            Request Service
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className={`${styles.hamburger} ${menuOpen ? styles.open : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`${styles.mobileMenu} ${menuOpen ? styles.mobileOpen : ''}`}>
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={styles.mobileLink}
            onClick={() => { setMenuOpen(false); setActiveLink(href); }}
          >
            {label}
          </Link>
        ))}
        <Link
          href="/request"
          className="btn-primary"
          style={{ margin: '8px 24px 16px', justifyContent: 'center' }}
          onClick={() => setMenuOpen(false)}
        >
          Request Service
        </Link>
      </div>
    </nav>
  );
}
