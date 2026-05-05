import styles from './Testimonials.module.css';
import type { Testimonial } from '@/types';

const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'NovaTech',
    avatar: 'SC',
    quote: 'Luminary replaced five different tools for us. Our sprint velocity increased by 40% in the first month alone.',
  },
  {
    id: '2',
    name: 'Marcus Williams',
    role: 'Engineering Lead',
    company: 'Axiom',
    avatar: 'MW',
    quote: 'The real-time collaboration is genuinely magical. It feels like everyone is in the same room even across timezones.',
  },
  {
    id: '3',
    name: 'Priya Sharma',
    role: 'Head of Product',
    company: 'Flowbase',
    avatar: 'PS',
    quote: 'We evaluated 12 tools. Luminary was the only one that balanced power with simplicity. Our team adopted it in days.',
  },
  {
    id: '4',
    name: 'James Nguyen',
    role: 'Founder',
    company: 'Stackr',
    avatar: 'JN',
    quote: 'The analytics dashboard finally gives us the visibility we needed. We can see exactly where bottlenecks are.',
  },
  {
    id: '5',
    name: 'Elif Yilmaz',
    role: 'VP Engineering',
    company: 'DataStream',
    avatar: 'EY',
    quote: 'Customer support is world-class. Every feature request we submit gets a thoughtful response within hours.',
  },
  {
    id: '6',
    name: 'Daniel Park',
    role: 'Staff Engineer',
    company: 'Orbit',
    avatar: 'DP',
    quote: 'The GitHub integration is seamless. Issues, PRs, and deployments are all reflected in Luminary automatically.',
  },
];

const avatarColors = [
  'linear-gradient(135deg, #7c6fef, #e86cac)',
  'linear-gradient(135deg, #4fd1c5, #7c6fef)',
  'linear-gradient(135deg, #e86cac, #f6ad55)',
  'linear-gradient(135deg, #f6ad55, #4fd1c5)',
  'linear-gradient(135deg, #7c6fef, #4fd1c5)',
  'linear-gradient(135deg, #e86cac, #7c6fef)',
];

export default function Testimonials() {
  return (
    <section id="testimonials" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.header}>
          <span className={styles.eyebrow}>Testimonials</span>
          <h2 className={styles.title}>Loved by teams everywhere</h2>
          <p className={styles.subtitle}>
            Don't take our word for it — hear what our customers have to say.
          </p>
        </div>

        <div className={styles.grid}>
          {testimonials.map((t, i) => (
            <div key={t.id} className={styles.card}>
              <div className={styles.stars}>
                {'★★★★★'}
              </div>
              <p className={styles.quote}>"{t.quote}"</p>
              <div className={styles.author}>
                <div
                  className={styles.avatar}
                  style={{ background: avatarColors[i] }}
                >
                  {t.avatar}
                </div>
                <div className={styles.authorInfo}>
                  <span className={styles.authorName}>{t.name}</span>
                  <span className={styles.authorRole}>{t.role}, {t.company}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
