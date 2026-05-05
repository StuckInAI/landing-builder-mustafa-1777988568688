import { Zap, Github, Twitter, Linkedin } from 'lucide-react';
import styles from './Footer.module.css';

type FooterLink = {
  label: string;
  href: string;
};

type FooterGroup = {
  heading: string;
  links: FooterLink[];
};

const footerGroups: FooterGroup[] = [
  {
    heading: 'Product',
    links: [
      { label: 'Features', href: '#features' },
      { label: 'Pricing', href: '#pricing' },
      { label: 'Changelog', href: '#' },
      { label: 'Roadmap', href: '#' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About', href: '#' },
      { label: 'Blog', href: '#' },
      { label: 'Careers', href: '#' },
      { label: 'Press', href: '#' },
    ],
  },
  {
    heading: 'Developers',
    links: [
      { label: 'API Docs', href: '#' },
      { label: 'Status', href: '#' },
      { label: 'Integrations', href: '#' },
      { label: 'GitHub', href: '#' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy', href: '#' },
      { label: 'Terms', href: '#' },
      { label: 'Cookies', href: '#' },
      { label: 'Security', href: '#' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.top}>
          <div className={styles.brand}>
            <a href="#" className={styles.logo}>
              <Zap size={22} className={styles.logoIcon} />
              <span>Luminary</span>
            </a>
            <p className={styles.tagline}>
              The all-in-one productivity platform for high-performing teams.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialBtn} aria-label="GitHub">
                <Github size={18} />
              </a>
              <a href="#" className={styles.socialBtn} aria-label="Twitter">
                <Twitter size={18} />
              </a>
              <a href="#" className={styles.socialBtn} aria-label="LinkedIn">
                <Linkedin size={18} />
              </a>
            </div>
          </div>

          <div className={styles.links}>
            {footerGroups.map((group) => (
              <div key={group.heading} className={styles.linkGroup}>
                <span className={styles.groupHeading}>{group.heading}</span>
                <ul className={styles.linkList}>
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <a href={link.href} className={styles.link}>{link.label}</a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottom}>
          <span className={styles.copyright}>© {new Date().getFullYear()} Luminary, Inc. All rights reserved.</span>
          <span className={styles.madeWith}>Built with ❤️ for ambitious teams.</span>
        </div>
      </div>
    </footer>
  );
}
