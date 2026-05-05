import { useState } from 'react';
import { Menu, X, Zap } from 'lucide-react';
import styles from './Navbar.module.css';
import type { NavItem } from '@/types';

const navItems: NavItem[] = [
  { label: 'Features', href: '#features' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.nav}>
      <div className={styles.container}>
        <a href="#" className={styles.logo}>
          <Zap size={22} className={styles.logoIcon} />
          <span>Luminary</span>
        </a>

        <ul className={styles.navLinks}>
          {navItems.map((item) => (
            <li key={item.label}>
              <a href={item.href} className={styles.navLink}>{item.label}</a>
            </li>
          ))}
        </ul>

        <div className={styles.actions}>
          <a href="#" className={styles.loginBtn}>Log in</a>
          <a href="#pricing" className={styles.ctaBtn}>Get started</a>
        </div>

        <button
          className={styles.menuBtn}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className={styles.mobileMenu}>
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={styles.mobileLink}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href="#pricing" className={styles.mobileCta} onClick={() => setMenuOpen(false)}>
            Get started
          </a>
        </div>
      )}
    </nav>
  );
}
